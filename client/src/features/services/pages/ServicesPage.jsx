import { Navigate, useParams } from "react-router-dom";

import { usePageContent } from "@/features/cms/hooks/usePageContent";
import { usePublicPagePath } from "@/features/cms/hooks/useAboutPath";
import SectionRenderer from "@/features/cms/components/SectionRenderer";
import { ROUTES } from "@/shared/constants/routes.constants";
import SEO from "@/shared/components/SEO";
import Loader from "@/shared/components/Loader";
import ErrorState from "@/shared/components/ErrorState";
import NotFoundPage from "@/shared/components/feedback/NotFoundPage";
import { Container } from "@/shared/components/common/Container";
import ServicesHeroSection from "../components/ServicesHeroSection";
import ServicesGridSection from "../components/ServicesGridSection";
import ServicesCTASection from "../components/ServicesCTASection";

const REGISTRY = {
  "services-list": ServicesGridSection,
  "services-listing": ServicesGridSection,
  services: ServicesGridSection,
  cta: ServicesCTASection,
};

export default function ServicesPage() {
  const { slug } = useParams();
  const { path, loading: navigationLoading } = usePublicPagePath("services");
  const redirect = !slug && path !== ROUTES.SERVICES;
  const { data: page, loading, error, retry } = usePageContent(redirect ? null : slug ?? "services");

  if (redirect) return <Navigate to={path} replace />;
  if (loading || (!slug && navigationLoading && error?.response?.status === 404)) {
    return <main><Container className="py-12"><Loader>Loading services…</Loader></Container></main>;
  }
  if (error && error.response?.status !== 404) {
    return <main><Container className="py-12"><ErrorState onRetry={retry}>The Services page is temporarily unavailable.</ErrorState></Container></main>;
  }
  if (page?.pageKey !== "services") return <NotFoundPage />;

  const visible = page.sections?.filter((section) => section.isVisible !== false) ?? [];
  const listing = visible.find((section) => section.sectionKey === "services-list")
    ?? visible.find((section) => ["services-listing", "services"].includes(section.sectionKey));
  const sections = visible.filter((section) => section === listing || section.sectionKey === "cta");
  const showBanner = page.banner && page.banner.isVisible !== false;
  return (
    <main className="about-page bg-white">
      <SEO page={page} />
      {showBanner ? <ServicesHeroSection banner={page.banner} title={page.title} /> : <h1 className="sr-only">{page.title}</h1>}
      <SectionRenderer page={page} sections={sections} registry={REGISTRY} />
    </main>
  );
}
