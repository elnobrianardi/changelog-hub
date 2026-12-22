import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ChangelogArticle } from "@/features/changelog/components/ChangelogArticle";
import { JsonLd } from "@/components/seo/JsonLd";
import { BASE_URL, buildArticleMetadata, extractTldr } from "@/lib/seo";

interface ChangeLogDetailProps {
  params: Promise<{ id: string }>;
}

const getChangelog = cache(async (id: string) => {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("changelogs")
        .select("id, title, content, created_at")
        .eq("id", id)
        .single();

    if (error || !data) {
        return null;
    }

    return data
})

export async function generateMetadata({
    params,
}: ChangeLogDetailProps) : Promise<Metadata> {
    const { id } = await params;
    const changelog = await getChangelog(id);

    if(!changelog) {
        return { title: "Changelog not found" };
    }

    return buildArticleMetadata({
        title: changelog.title,
        description: changelog.content,
        path: `/changelog/${changelog.id}`,
        publishedTime: changelog.created_at,
    });
}

export default async function ChangelogDetailPage({
  params,
}: ChangeLogDetailProps) {
  const { id } = await params;
  const changelog = await getChangelog(id)

  if (!changelog) {
    notFound();
  }

  const tldr = extractTldr(changelog.content);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: changelog.title,
    description: tldr,
    datePublished: changelog.created_at,
    dateModified: changelog.created_at,
    mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${BASE_URL}/changelog/${changelog.id}`,
    },
    publisher: {
        "@type": "Organization",
        name: "Changelog Hub",
    }
  }


  return (
    <main className="mx-auto max-w-2xl px-4 py-10 space-y-4">
        <JsonLd data={jsonLd} />
      <Link
        href="/changelog"
        className="inline-block text-sm text-gray-500 hover:text-gray-700 transition-colors"
      >
        ← Back to changelog
      </Link>
      <ChangelogArticle
        title={changelog.title}
        content={changelog.content}
        createdAt={changelog.created_at}
        tldr={tldr}
      />
    </main>
  );
}
