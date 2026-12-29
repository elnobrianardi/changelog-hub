import {createOpenAICompatible} from "@ai-sdk/openai-compatible"

const sumopod = createOpenAICompatible({
    name: "sumopod",
    baseURL: process.env.AI_BASE_URL!,
    apiKey: process.env.AI_API_KEY!,
    supportsStructuredOutputs: true
})

export const aiModel = sumopod(process.env.AI_MODEL! || "deepseek-flash")

export const embeddingModel = sumopod.embeddingModel(
    process.env.AI_EMBEDDING_MODEL || "text-embedding-3-small"
)