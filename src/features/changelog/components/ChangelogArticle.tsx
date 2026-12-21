interface ChangelogArticleProps {
  title: string;
  content: string;
  createdAt: string;
}

export function ChangelogArticle({
  title,
  content,
  createdAt,
}: ChangelogArticleProps) {
  return (
    <article>
      <header>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <time dateTime={createdAt} className="block text-sm text-gray-500">
          {new Date(createdAt).toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </time>
      </header>
      <div className="whitespace-pre-wrap leading-relaxed text-gray-800">
        {content}
      </div>
    </article>
  );
}
