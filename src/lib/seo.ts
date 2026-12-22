import type { Metadata } from "next";

export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3001"

interface CreateMetadataOptions {
    title: string
    description: string
    path: string
    publishedTime: string
}

export function extractTldr(content: string, maxLength: number = 160): string {
    const cleaned = content.replace(/\s+/g, " ").trim()
    if (cleaned.length <= maxLength) return cleaned
    return `${cleaned.slice(0, maxLength).trim()}...`
}

export function buildArticleMetadata({
    title,
    description,
    path,
    publishedTime,
}: CreateMetadataOptions): Metadata {
    const cleanDescription = extractTldr(description, 155)
    const url = `${BASE_URL}${path}`

    return {
        title: `${title} | Changelog Hub`,
        description: cleanDescription,
        alternates: { canonical: url },
        openGraph: {
            title,
            description: cleanDescription,
            url,
            type: "article",
            publishedTime,
    },
    twitter: {
        card: "summary_large_image",
        title,
        description: cleanDescription,
    }
}
}