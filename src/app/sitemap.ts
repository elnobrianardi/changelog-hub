import type { MetadataRoute } from 'next'
import { createClient } from '@/lib/supabase/server'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3001'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const supabase = await createClient()

    const { data: changelogs } = await supabase
    .from('changelogs')
    .select('id, created_at')
    .order('created_at', { ascending: false })

    const changelogUrls: MetadataRoute.Sitemap = (changelogs ?? []).map((item) => ({
        url: `${BASE_URL}/changelog/${item.id}`,
        lastModified: new Date(item.created_at),
        changeFrequency: 'weekly',
        priority: 0.8,
    }))

    return [
        {
            url: BASE_URL,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1.0,
        },
        {
            url: `${BASE_URL}/changelog`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.9,
        },
        ...changelogUrls,
    ]
}