import { useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { usePageContent } from "@/features/cms/hooks/usePageContent";
import { APP_CONFIG } from "@/shared/constants/app.constants";
import { getBlogPath } from "@/shared/constants/routes.constants";
import { Container } from "@/shared/components/common/Container";
import ErrorState from "@/shared/components/ErrorState";
import SEO from "@/shared/components/SEO";
import NotFoundPage from "@/shared/components/feedback/NotFoundPage";
import { useBlogDetails } from "../hooks/useBlogDetails";
import BlogArticleHeader from "../components/BlogArticleHeader";
import BlogContent from "../components/BlogContent";
import BlogImage from "../components/BlogImage";
import RelatedBlogs from "../components/RelatedBlogs";
import NewsletterSection from "../components/sections/NewsletterSection";
import BlogsCTASection from "../components/sections/BlogsCTASection";
import "./blogs.css";
import "./article.css";

function ArticleFooter() {
  const { data } = usePageContent("blogs");
  const visible = data?.sections?.filter(item => item.isVisible !== false);
  const newsletter = visible?.find(item => item.sectionKey === "newsletter");
  const cta = visible?.find(item => item.sectionKey === "cta");
  return (
    <>
      {newsletter?.content && <NewsletterSection content={newsletter.content} source="article" />}
      {cta?.content && <BlogsCTASection content={cta.content} />}
    </>
  );
}

function ArticleSkeleton() {
  return (
    <Container as="main" role="status" aria-label="Loading article" className="space-y-6 py-10 motion-safe:animate-pulse">
      {["h-4 w-36", "h-24 w-5/6", "h-12", "h-8 w-2/3", "aspect-[2.7]", "h-32"].map((size) =>
        <div key={size} className={`rounded-2xl bg-slate-100 ${size}`} />)}
    </Container>
  );
}

export default function BlogDetailsPage() {
  const root = useRef(null);
  const { slug } = useParams();
  const { data: article, loading, error, retry } = useBlogDetails(slug);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [slug]);

  useEffect(() => {
    if (!article || !window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.dataset.entered = "true";
        observer.unobserve(entry.target);
      }
    });
    root.current.querySelectorAll(".article-body > picture img, .article-body > h2, .article-body li")
      .forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [article]);

  if (loading) return <ArticleSkeleton />;
  if (error && ![400, 404, 422].includes(error.response?.status)) {
    return <main className="py-16"><ErrorState onRetry={retry}>This article is temporarily unavailable.</ErrorState></main>;
  }
  if (!article) return <NotFoundPage />;

  const isLocal = (url) => /^(localhost|127\.|\[::1\])/.test(url.hostname);
  const site = new URL(APP_CONFIG.SITE_URL);
  const url = new URL(getBlogPath(article.slug), import.meta.env.PROD && isLocal(site) ? window.location.origin : site);
  const post = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: article.featuredImage?.url || article.thumbnail?.url,
    author: article.author?.name ? { "@type": article.author.name === APP_CONFIG.NAME ? "Organization" : "Person", name: article.author.name } : undefined,
    datePublished: article.publishedAt || undefined,
    dateModified: article.updatedAt || undefined,
    mainEntityOfPage: url.href,
  };

  return (
    <main ref={root} className="article-page wrap-anywhere [--container-max-width:1320px]" key={slug}>
      <SEO page={article} canonicalPath={url.href} article />
      <script type="application/ld+json">{JSON.stringify(post).replaceAll("<", "\\u003c")}</script>
      <Container as="article" id="article-start" tabIndex={-1} className="scroll-mt-24 pt-6 pb-16 lg:pb-24">
        <BlogArticleHeader article={article} url={import.meta.env.PROD && isLocal(url) ? null : url.href} />
        <BlogImage article={article} large priority sizes="(min-width: 1440px) 1320px, 94vw"
          className="aspect-[1.55] w-full rounded-[clamp(20px,3vw,40px)] sm:aspect-[2.7]" />
        <BlogContent article={article} />
      </Container>
      <RelatedBlogs currentArticle={article} />
      <ArticleFooter />
    </main>
  );
}
