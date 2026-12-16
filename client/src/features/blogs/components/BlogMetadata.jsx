export default function BlogMetadata({ article, className }) {
  const labels = [article.category?.name, article.readingTime > 0 && `${article.readingTime} min read`];
  return <p className={className}>{labels.filter(Boolean).join(" \u00b7 ")}</p>;
}
