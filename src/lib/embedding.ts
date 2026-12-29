import { embed } from "ai";
import { embeddingModel } from "./ai";

export async function generateEmbedding(text:string): Promise<number[]> {
    const cleaned = text.replace(/\n+/g," ").trim()

    const {embedding} = await embed({
        model: embeddingModel,
        value: cleaned
    })

    return embedding
}