import { Calendar, Clock, UserRound } from "lucide-react";

function BlogArticleMeta({ article }) {
  const date = article.publishedAt && new Date(article.publishedAt);
  const words = article.content?.replace(/<[^>]*>/g, " ").match(/\S+/g)?.length || 0;
  const minutes = article.readingTime > 0 ? article.readingTime : Math.ceil(words / 200);
  return (
    <div className="article-meta flex flex-wrap gap-5 border-t border-slate-400 pt-7 font-medium sm:gap-14">
      {article.author?.name && <span><UserRound />{article.author.name}</span>}
      {minutes > 0 && <span><Clock />{minutes} min read</span>}
      {date && Number.isFinite(date.valueOf()) && (
        <time dateTime={date.toISOString()}><Calendar />
          {date.toLocaleDateString("en-GB", { dateStyle: "long", timeZone: "Asia/Kolkata" })}
        </time>
      )}
    </div>
  );
}

function BlogSocialShare({ url, title }) {
  const target = encodeURIComponent(url);
  const networks = [
    ["LinkedIn", "in", "https://www.linkedin.com/sharing/share-offsite/?url=" + target],
    ["Facebook", "f", "https://www.facebook.com/sharer/sharer.php?u=" + target],
    ["X", "X", "https://twitter.com/intent/tweet?url=" + target + "&text=" + encodeURIComponent(title)],
  ];
  return (
    <div className="mt-8 flex flex-wrap items-center gap-3 font-medium">
      <span className="mr-2">Share article</span>
      {networks.map(([name, icon, href]) => (
        <a key={name} href={href} aria-label={`Share on ${name} (opens in a new tab)`} target="_blank" rel="noopener noreferrer"
          className="grid size-12 place-items-center rounded-full border text-lg font-bold hover:bg-home-teal hover:text-white focus-visible:outline-2 motion-safe:transition motion-safe:hover:scale-105">
          {icon}
        </a>
      ))}
    </div>
  );
}

export default function BlogArticleHeader({ article, url }) {
  return (
    <header className="article-header space-y-5 pb-10 sm:pb-14">
      {article.category?.name && <p className="text-sm font-bold text-home-teal uppercase before:mb-5 before:block before:h-1 before:w-14 before:bg-home-medium">{article.category.name}</p>}
      <h1 className="max-w-[1200px] text-[clamp(2rem,4vw,3.5rem)] leading-[1.3] font-bold tracking-tight">{article.title}</h1>
      {article.excerpt && <p className="max-w-6xl pb-4 text-lg text-home-muted sm:text-xl">{article.excerpt}</p>}
      <BlogArticleMeta article={article} />
      {url && <BlogSocialShare url={url} title={article.title} />}
    </header>
  );
}
