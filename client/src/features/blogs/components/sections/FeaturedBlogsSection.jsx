import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getBlogPath } from "@/shared/constants/routes.constants";
import { CarouselControls, CarouselProgress } from "@/shared/components/CarouselControls";
import { Container } from "@/shared/components/common/Container";
import ErrorState from "@/shared/components/ErrorState";
import SectionHeading from "@/shared/components/SectionHeading";
import { useSiteCarousel } from "@/shared/hooks/useSiteCarousel";
import { useBlogs } from "../../hooks/useBlogs";
import BlogImage from "../BlogImage";
import BlogMetadata from "../BlogMetadata";

function FeaturedCarousel({ items }) {
  const { attachViewport, onKeyDown, ...carousel } = useSiteCarousel({ align: "start", loop: false });
  return (
    <div className="mt-9 lg:mt-11" role="region" aria-label="Featured articles" onKeyDown={onKeyDown}>
      <div ref={attachViewport} className="overflow-hidden">
        <div className="flex touch-pan-y">
          {items.map((article, index) => (
            <article key={article._id} inert={index !== carousel.index}
              className="flex min-w-0 flex-[0_0_100%] flex-col lg:grid lg:grid-cols-[53%_9.5%_37.5%] lg:items-center">
              <BlogImage article={article} large sizes="(min-width: 1024px) 810px, 94vw"
                className="h-[clamp(12rem,49vw,25rem)] rounded-[24px] lg:col-[1/3] lg:row-start-1 lg:h-[clamp(26rem,34vw,31rem)]" />
              <div className="relative mt-4 flex flex-1 flex-col rounded-[24px] bg-white p-6 text-home-heading shadow-lg lg:col-[2/4] lg:row-start-1 lg:my-6 lg:min-h-[25rem] lg:px-8 lg:py-7">
                <div className="mb-4 h-[3px] w-11 bg-home-medium" />
                <BlogMetadata article={article} className="text-xs font-bold text-home-medium uppercase sm:text-sm" />
                <h3 className="mt-5 text-[clamp(1.45rem,2.25vw,2rem)] leading-[1.28] font-bold tracking-tight">{article.title}</h3>
                <p className="mt-6 mb-9 line-clamp-4 text-base leading-snug text-home-muted lg:text-lg">{article.excerpt}</p>
                <Link to={getBlogPath(article.slug)} className="mt-auto inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-home-teal px-5 font-bold text-white hover:bg-home-medium">
                  Read Full Article <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
      {items.length > 1 && (
        <div className="mt-4 flex items-center gap-5 px-1 sm:px-6 [&_button]:bg-white">
          <CarouselProgress carousel={carousel} label="Featured article progress" className="flex-1" />
          <CarouselControls carousel={carousel} label="featured article" />
          <span className="sr-only" aria-live="polite">Article {carousel.index + 1} of {items.length}</span>
        </div>
      )}
    </div>
  );
}

export default function FeaturedBlogsSection({ content }) {
  const { data, error, retry, loading } = useBlogs({ featuredOnly: true, limit: Math.min(content.limit || 4, 10) });
  if (data && !data.items.length) return null;
  return (
    <section className="home-dark py-10" id="featured-blogs">
      <Container>
        <SectionHeading content={content} />
        {loading && <div role="status" aria-label="Loading featured articles" className="mt-10 h-[28rem] rounded-3xl bg-white/15 motion-safe:animate-pulse" />}
        {error && <ErrorState onRetry={retry}>Featured articles are temporarily unavailable.</ErrorState>}
        {data && <FeaturedCarousel items={data.items} />}
      </Container>
    </section>
  );
}
