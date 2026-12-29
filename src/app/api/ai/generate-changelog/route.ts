import { NextRequest, NextResponse } from "next/server"
import { generateText, Output } from "ai"
import { z } from "zod"
import { aiModel } from "@/lib/ai"
import { createClient } from "@/lib/supabase/server"
import { checkAiRateLimit } from "@/lib/ratelimit"

const requestSchema = z.object({
    commits: z.string().min(5, "Commit notes are too short")
})

const changelogSchema = z.object({
    title: z.string().describe("A concise, user-friendly title for the changelog entry"),
    summary: z
    .string()
    .describe("A clear 1-3 sentence publiv summary explaining user impact"),
    tags: z
    .array(z.string())
    .min(1)
    .max(5)
    .describe("Short lowercase category/SEO tas, e.g. feature, bugfix, ui")
})

export async function POST(req: NextRequest) {
    try {
        const supabase = await createClient()
        const {
            data: { user },
        } = await supabase.auth.getUser()

        const rateLimited = await checkAiRateLimit(req, user?.id)
        if (rateLimited) return rateLimited

        const body = await req.json()
        const parsed = requestSchema.safeParse(body)
        
        if(!parsed.success) {
            return NextResponse.json(
                {error: z.flattenError(parsed.error).fieldErrors},
                {status: 400}
            )
        }

        const { output } = await generateText({
            model: aiModel,
            output: Output.object({
                schema: changelogSchema,
            }),
            prompt: `You are a product writer for a software Changelog Hub.
        Convert the following raw technical commit notes into a polished, public-facing release note.
        Keep the tone clear, concise, and focused on user value—avoid internal jargon.

        Raw commit notes:
        ${parsed.data.commits}`,
            });

    return NextResponse.json(output)
    } catch (error) {
        console.error("Error generating changelog:", error)
        return NextResponse.json(
            { error: "Failed to generate release note"},
            { status: 500 }
        )
    } 
}