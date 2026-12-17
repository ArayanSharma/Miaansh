import { usePageContent } from "@/features/cms/hooks/usePageContent";
import SectionRenderer from "@/features/cms/components/SectionRenderer";
import SEO from "@/shared/components/SEO";
import { Container } from "@/shared/components/common/Container";
import ErrorState from "@/shared/components/ErrorState";
import NotFoundPage from "@/shared/components/feedback/NotFoundPage";
import BlogsHeroSection from "../components/sections/BlogsHeroSection";
import FeaturedBlogsSection from "../components/sections/FeaturedBlogsSection";
import BlogCollectionSection from "../components/sections/BlogCollectionSection";
import RecommendedBlogsSection from "../components/sections/RecommendedBlogsSection";
import NewsletterSection from "../components/sections/NewsletterSection";
import BlogsCTASection from "../components/sections/BlogsCTASection";
import "./blogs.css";

const registry = {
  "featured-blogs": FeaturedBlogsSection,
  "blogs-list": BlogCollectionSection,
  "blogs-listing": BlogCollectionSection,
  "recommended-blogs": RecommendedBlogsSection,
  newsletter: NewsletterSection,
  cta: BlogsCTASection,
};

export default function BlogsPage() {
  const { data: page, loading, error, retry } = usePageContent("blogs");

  if (loading) {
    return (
      <main role="status" aria-label="Loading articles">
        <Container className="space-y-10 py-6 motion-safe:animate-pulse">
          <div className="h-[29rem] rounded-3xl bg-slate-100" />
          <div className="h-36 rounded-2xl bg-slate-100" />
        </Container>
      </main>
    );
  }
  if (error && error.response?.status !== 404) {
    return <main><Container className="py-12"><ErrorState onRetry={retry}>The Blogs page is temporarily unavailable.</ErrorState></Container></main>;
  }
  if (page?.pageKey !== "blogs") return <NotFoundPage />;

  const visible = page.sections?.filter((section) => section.isVisible !== false) ?? [];
  const hasListing = visible.some((section) => section.sectionKey === "blogs-list");
  const sections = visible.filter((section) => !hasListing || section.sectionKey !== "blogs-listing");
  return (
    <main className="about-page blogs-page bg-white wrap-anywhere">
      <SEO page={page} />
      {page.banner && page.banner.isVisible !== false
        ? <BlogsHeroSection banner={page.banner} title={page.title} />
        : <h1 className="sr-only">{page.title}</h1>}
      <SectionRenderer page={page} sections={sections} registry={registry} />
    </main>
  );
}
