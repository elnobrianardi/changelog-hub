import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ChangelogArticle } from "@/features/changelog/components/ChangelogArticle";

interface ChangeLogDetailProps {
  params: Promise<{ id: string }>;
}

export default async function ChangelogDetailPage({
  params,
}: ChangeLogDetailProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: changelog, error } = await supabase
    .from("changelogs")
    .select("id, title, content, created_at")
    .eq("id", id)
    .single();

  if (error || !changelog) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 space-y-4">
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
      />
    </main>
  );
}
