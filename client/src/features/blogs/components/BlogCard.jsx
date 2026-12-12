import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import OptimizedImage from "@/shared/components/OptimizedImage";
import { getBlogPath } from "@/shared/constants/routes.constants";

export default function BlogCard({ article }) {
  const href = getBlogPath(article.slug);

  return (
    <article className="site-card flex h-full flex-col rounded-[21px] border border-[#dce6eb] bg-white transition-shadow hover:shadow-md motion-reduce:transition-none">
      <OptimizedImage
        media={article.thumbnail || article.featuredImage}
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 47vw, 94vw"
        className="aspect-[1.87] w-full rounded-[20px] object-cover"
      />
      <div className="flex flex-1 flex-col p-5">
        {article.category?.name && <p className="home-eyebrow mb-2 text-[13px]">{article.category.name}</p>}
        <h3 className="line-clamp-2 text-[1.4rem] leading-tight font-bold">{article.title}</h3>
        {article.excerpt && <p className="mt-3 line-clamp-3 text-[15px] leading-snug text-home-muted">{article.excerpt}</p>}
        <Link to={href} aria-label={`Read more about ${article.title}`} className="mt-auto inline-flex w-fit items-center gap-4 pt-6 font-semibold text-[#bc2637] transition-colors hover:text-home-teal">
          Read More <ArrowRight className="size-[18px]" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
