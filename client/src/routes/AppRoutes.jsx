import { Component, lazy, Suspense } from "react";
import { Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { usePageContent } from "@/features/cms/hooks/usePageContent";
import ErrorState from "@/shared/components/ErrorState";
import NotFoundPage from "@/shared/components/feedback/NotFoundPage";
import { ROUTES } from "@/shared/constants/routes.constants";

const HomePage = lazy(() => import("@/features/home/pages/HomePage"));
const AboutPage = lazy(() => import("@/features/about/pages/AboutPage"));
const ServicesPage = lazy(() => import("@/features/services/pages/ServicesPage"));
const ServiceDetailsPage = lazy(() => import("@/features/services/pages/ServiceDetailsPage"));
const GalleryPage = lazy(() => import("@/features/gallery/pages/GalleryPage"));
const BlogsPage = lazy(() => import("@/features/blogs/pages/BlogsPage"));
const BlogDetailsPage = lazy(() => import("@/features/blogs/pages/BlogDetailsPage"));
const ContactPage = lazy(() => import("@/features/contact/pages/ContactPage"));
const LegalPage = lazy(() => import("@/features/settings/pages/LegalPage"));
const DesignPreviewPage = lazy(() => import("@/features/home/pages/DesignPreviewPage"));

function CharterRedirect() {
  const { search } = useLocation();
  return <Navigate to={{ pathname: ROUTES.HOME, search, hash: "#charter-enquiry" }} replace />;
}

function LoadingPage() {
  return <p role="status" className="p-6">Loading page…</p>;
}

function CmsSlugPage() {
  const { slug } = useParams();
  const validSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
  const page = usePageContent(validSlug ? slug : null);

  if (page.loading) return <LoadingPage />;
  if (page.error && page.error.response?.status !== 404) {
    return <main className="p-6"><ErrorState onRetry={page.retry} /></main>;
  }

  // Custom slugs still work when the page is hidden from navigation.
  switch (page.data?.pageKey) {
    case "about": return <AboutPage resolved={page} />;
    case "services": return <ServicesPage resolved={page} />;
    case "gallery": return <GalleryPage resolved={page} />;
    default: return <NotFoundPage />;
  }
}

class PageErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="p-6">
        <ErrorState onRetry={() => window.location.reload()}>
          This page could not load. Reload the page to try again.
        </ErrorState>
      </main>
    );
  }
}

export default function AppRoutes() {
  const { pathname } = useLocation();

  return (
    <PageErrorBoundary key={pathname}>
      <Suspense fallback={<LoadingPage />}>
        <Routes>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.ABOUT} element={<AboutPage />} />
          <Route path={ROUTES.SERVICES} element={<ServicesPage />} />
          <Route path={ROUTES.SERVICE_DETAILS} element={<ServiceDetailsPage />} />
          <Route path={ROUTES.GALLERY} element={<GalleryPage />} />
          <Route path={ROUTES.BLOGS} element={<BlogsPage />} />
          <Route path={ROUTES.BLOG_DETAILS} element={<BlogDetailsPage />} />
          <Route path={ROUTES.CONTACT} element={<ContactPage />} />
          <Route path={ROUTES.REQUEST_CHARTER} element={<CharterRedirect />} />
          <Route path={ROUTES.PRIVACY_POLICY} element={<LegalPage privacy />} />
          <Route path={ROUTES.TERMS_AND_CONDITIONS} element={<LegalPage />} />
          <Route path="/:slug" element={<CmsSlugPage />} />
          {import.meta.env.DEV && <Route path="/design-preview" element={<DesignPreviewPage />} />}
          <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </PageErrorBoundary>
  );
}
