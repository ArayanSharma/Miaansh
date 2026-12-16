import { Navigate, useParams } from "react-router-dom";
import { usePageContent } from "@/features/cms/hooks/usePageContent";
import { usePublicPagePath } from "@/features/cms/hooks/useAboutPath";
import { ROUTES } from "@/shared/constants/routes.constants";
import SEO from "@/shared/components/SEO";
import GalleryCTASection from "../components/sections/GalleryCTASection";
import ErrorState from "@/shared/components/ErrorState";
import NotFoundPage from "@/shared/components/feedback/NotFoundPage";
import { Container } from "@/shared/components/common/Container";
import GalleryHeroSection from "../components/sections/GalleryHeroSection";
import GalleryCollectionSection from "../components/sections/GalleryCollectionSection";

export default function GalleryPage({ resolved }) {
  const { slug } = useParams();
  const { path, loading: navigationLoading } = usePublicPagePath("gallery");
  const redirect = !slug && path !== ROUTES.GALLERY;
  const resource = usePageContent(redirect || resolved ? null : slug ?? "gallery");
  const { data: page, loading, error, retry } = resolved ?? resource;

  if (redirect) return <Navigate to={path} replace />;
  if (loading || (!slug && navigationLoading && error?.response?.status === 404)) {
    return <main><Container role="status" aria-label="Loading gallery" className="my-12 h-[50vh] rounded-3xl bg-slate-100 motion-safe:animate-pulse" /></main>;
  }
  if (error && error.response?.status !== 404) {
    return <main><Container className="py-12"><ErrorState onRetry={retry}>The gallery is temporarily unavailable.</ErrorState></Container></main>;
  }
  if (page?.pageKey !== "gallery") return <NotFoundPage />;

  const visible = page.sections?.filter((section) => section.isVisible !== false) ?? [];
  const collection = visible.find((section) => section.sectionKey === "gallery-list");
  const cta = visible.find((section) => section.sectionKey === "cta");
  return (
    <main className="about-page bg-white pb-4">
      <SEO page={page} />
      {page.banner && page.banner.isVisible !== false
        ? <GalleryHeroSection banner={page.banner} title={page.title} hasCollection={Boolean(collection)} />
        : <h1 className="sr-only">{page.title}</h1>}
      {collection && <GalleryCollectionSection content={collection.content} />}
      {cta && <GalleryCTASection content={cta.content} />}
    </main>
  );
}
