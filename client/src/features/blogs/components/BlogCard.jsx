import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import OptimizedImage from "@/shared/components/OptimizedImage";
import { getBlogPath } from "@/shared/constants/routes.constants";

import BlogImage from "./BlogImage";
import BlogMetadata from "./BlogMetadata";

export default function BlogCard({ article, listing, related, current = false }) {
  const href = getBlogPath(article.slug);

  if (listing || related) {
    const Action = current ? "a" : Link;
    const destination = current ? { href: "#article-start", "aria-current": "page" } : { to: href };
    const label = current ? "Back to top" : "Read Article";
    return (
      <article className="group relative flex min-w-0 flex-col rounded-[22px] border border-slate-200 bg-white p-3 shadow-[0_4px_18px_#0c192b0d] transition-[border-color,box-shadow] hover:border-home-teal hover:shadow-xl focus-within:border-home-teal focus-within:shadow-xl motion-reduce:transition-none">
        <BlogImage article={article} className="aspect-[1.8] rounded-2xl" sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 90vw" />
        <div className="flex flex-1 flex-col px-2 pt-5 pb-1">
          {related ? <p className="text-xs font-bold text-home-teal uppercase">{article.category?.name}</p> : <BlogMetadata article={article} className="text-xs font-bold text-[#206c80] uppercase" />}
          <h3 className="mt-4 text-[clamp(1.25rem,1.7vw,1.5rem)] leading-[1.3] font-bold tracking-tight lg:min-h-[3.9em]">{article.title}</h3>
          {!related && <p className="mt-2 mb-8 line-clamp-3 leading-snug text-home-muted">{article.excerpt}</p>}
          <Action {...destination} aria-label={`${label}: ${article.title}`}
            className="mt-auto inline-flex items-center gap-4 font-bold text-[#ce2437] after:absolute after:inset-0 after:rounded-[22px] group-hover:text-home-teal focus-visible:text-home-teal">
            {label} <ArrowUpRight className={related ? "ml-auto size-11 rounded-full bg-home-coral p-3 text-white group-hover:bg-home-teal group-focus-within:bg-home-teal" : undefined} size={20} aria-hidden="true" />
          </Action>
        </div>
      </article>
    );
  }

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
