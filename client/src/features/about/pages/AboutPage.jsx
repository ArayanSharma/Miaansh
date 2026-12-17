import { Navigate } from "react-router-dom";
import SectionRenderer from "@/features/cms/components/SectionRenderer";
import { useRoutedPage } from "@/features/cms/hooks/usePublicPagePath";
import SEO from "@/shared/components/SEO";
import Loader from "@/shared/components/Loader";
import ErrorState from "@/shared/components/ErrorState";
import NotFoundPage from "@/shared/components/feedback/NotFoundPage";
import { Container } from "@/shared/components/common/Container";
import AboutHeroSection from "../components/AboutHeroSection";
import { ABOUT_SECTIONS } from "../aboutSectionRegistry";

export default function AboutPage({ resolved }) {
  const { data: page, loading, error, retry, redirect } = useRoutedPage("about", resolved);

  if (redirect) return <Navigate to={redirect} replace />;
  if (loading) {
    return <main><Container className="py-12"><Loader>Loading About Us…</Loader></Container></main>;
  }
  if (error && error.response?.status !== 404) return <main><Container className="py-12"><ErrorState onRetry={retry}>About Us is temporarily unavailable.</ErrorState></Container></main>;
  if (page?.pageKey !== "about") return <NotFoundPage />;

  const showBanner = page.banner && page.banner.isVisible !== false;
  const sections = page.sections?.filter((section) => section.isVisible !== false) ?? [];
  return (
    <main className="about-page bg-white">
      <SEO page={page} />
      {showBanner ? <AboutHeroSection banner={page.banner} title={page.title} /> : <h1 className="sr-only">{page.title}</h1>}
      <SectionRenderer page={page} sections={sections} registry={ABOUT_SECTIONS} />
    </main>
  );
}
