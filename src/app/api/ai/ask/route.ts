import { NextResponse } from "next/server";
import { generateText } from "ai";
import z from "zod";
import { aiModel } from "@/lib/ai";
import { generateEmbedding } from "@/lib/embedding";
import { createClient } from "@/lib/supabase/server";
import { checkAiRateLimit } from "@/lib/ratelimit";

const askSchema = z.object({
  question: z
    .string()
    .min(3, "Question must be at least 3 characters")
    .max(500),
});

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const rateLimited = await checkAiRateLimit(req, user?.id);
    if (rateLimited) return rateLimited;

    const body = await req.json();
    const parsed = askSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid input",
          details: z.flattenError(parsed.error).fieldErrors,
        },
        { status: 400 },
      );
    }

    // 1. Change question to vector
    const queryEmbedding = await generateEmbedding(parsed.data.question);

    // 2. Find most similar changelog in supabase (pgvector)
    const { data: matches, error } = await supabase.rpc("match_changelogs", {
      query_embedding: queryEmbedding,
      match_threshold: 0.3,
      match_count: 5,
    });

    if (error) {
      console.error("Supabase RPC error:", error);
      return NextResponse.json(
        { error: "Failed to seatch changelogs" },
        { status: 500 },
      );
    }

    // If theres no relevant changelogs, answer directly without calling AI
    if (!matches || matches.length === 0) {
      return NextResponse.json({
        answer:
          "There's no changelog information that relevant to the question",
        sources: [],
      });
    }

    // 3. Build context from search result
    const context = matches
      .map(
        (
          item: { title: string; content: string; similarity: number },
          i: number,
        ) => `[${i + 1}] ${item.title}\n${item.content}`,
      )
      .join("\n\n");

    // 4. Ask deepseek-flash to answer ONLY based from context
    const { text } = await generateText({
      model: aiModel,
      prompt: `You are a helpful assistant for a software Changelog Hub.
Answer the user's question using ONLY the changelog entries provided below.
If the answer is not in the context, say that you don't have enough information.
Keep the answer concise and clear.

Context:
${context}

Question:
${parsed.data.question}`,
    });

    return NextResponse.json({
      answer: text,
      sources: matches.map(
        (m: { id: string; title: string; similarity: number }) => ({
          id: m.id,
          title: m.title,
          similarity: Number(m.similarity.toFixed(2)),
        }),
      ),
    });
  } catch (error) {
    console.error("Error in /api/ai/ask:", error);
    return NextResponse.json(
      { error: "Failed to answer question" },
      { status: 500 },
    );
  }
}
