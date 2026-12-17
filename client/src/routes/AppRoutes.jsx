import { lazy, Suspense } from "react";
import {
  Navigate,
  Routes,
  Route,
  useParams,
  useLocation,
} from "react-router-dom";

import { ROUTES } from
  "@/shared/constants/routes.constants";

import { usePageContent } from "@/features/cms/hooks/usePageContent";
import { usePublicPagePath } from "@/features/cms/hooks/useAboutPath";

import HomePage from
  "@/features/home/pages/HomePage";

import DesignPreviewPage from
  "@/features/home/pages/DesignPreviewPage";

import NotFoundPage from
  "@/shared/components/feedback/NotFoundPage";

const LegalPage = lazy(() => import("@/features/settings/pages/LegalPage"));
const AboutPage = lazy(() => import("@/features/about/pages/AboutPage"));
const ContactPage = lazy(() => import("@/features/contact/pages/ContactPage"));
const BlogDetailsPage = lazy(() => import("@/features/blogs/pages/BlogDetailsPage"));
const BlogsPage = lazy(() => import("@/features/blogs/pages/BlogsPage"));
const GalleryPage = lazy(() => import("@/features/gallery/pages/GalleryPage"));
const ServiceDetailsPage = lazy(() => import("@/features/services/pages/ServiceDetailsPage"));
const ServicesPage = lazy(() => import("@/features/services/pages/ServicesPage"));

function CharterRedirect() {
  const { search } = useLocation();
  return <Navigate to={{ pathname: "/", search, hash: "#charter-enquiry" }} replace />;
}

function CmsSlugPage() {
  const { slug } = useParams();
  const { path } = usePublicPagePath("services");
  const gallery = usePublicPagePath("gallery");
  const about = usePublicPagePath("about");
  const current = `/${slug}`;
  // A published gallery can have a custom slug and be absent from navigation.
  const unknown = ![path, gallery.path, about.path].includes(current);
  const resolve = unknown && !gallery.visible && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
  const result = usePageContent(resolve ? slug : null);

  if (gallery.path === current) return <GalleryPage />;
  if (path === current) return <ServicesPage />;
  if (unknown && gallery.loading) return <p role="status" className="p-6">Loading page...</p>;
  if (resolve && result.data?.pageKey !== "about") return <GalleryPage resolved={result} />;
  return <AboutPage />;
}

export default function AppRoutes() {
  return (
    <Routes>

      <Route
        path={ROUTES.HOME}
        element={<HomePage />}
      />

      <Route path={ROUTES.ABOUT} element={<Suspense fallback={<p role="status" className="p-6">Loading page…</p>}><AboutPage /></Suspense>} />
      <Route path={ROUTES.REQUEST_CHARTER} element={<CharterRedirect />} />
      <Route path={ROUTES.SERVICE_DETAILS} element={<Suspense fallback={<p role="status" className="p-6">Loading service...</p>}><ServiceDetailsPage /></Suspense>} />
      <Route path={ROUTES.SERVICES} element={<Suspense fallback={<p role="status" className="p-6">Loading services…</p>}><ServicesPage /></Suspense>} />
      <Route path={ROUTES.CONTACT} element={<Suspense fallback={<p role="status" className="p-6">Loading contact details...</p>}><ContactPage /></Suspense>} />
      <Route path={ROUTES.BLOG_DETAILS} element={<Suspense fallback={<p role="status" className="p-6">Loading article?</p>}><BlogDetailsPage /></Suspense>} />
      <Route path={ROUTES.BLOGS} element={<Suspense fallback={<p role="status" className="p-6">Loading blogs...</p>}><BlogsPage /></Suspense>} />
      <Route path={ROUTES.GALLERY} element={<Suspense fallback={<p role="status" className="p-6">Loading gallery...</p>}><GalleryPage /></Suspense>} />
      <Route path={ROUTES.PRIVACY_POLICY} element={<Suspense fallback={<p role="status">Loading…</p>}><LegalPage privacy /></Suspense>} />
      <Route path={ROUTES.TERMS_AND_CONDITIONS} element={<Suspense fallback={<p role="status">Loading…</p>}><LegalPage /></Suspense>} />
      <Route path="/:slug" element={<Suspense fallback={<p role="status" className="p-6">Loading page…</p>}><CmsSlugPage /></Suspense>} />

      {import.meta.env.DEV && (
        <Route
          path="/design-preview"
          element={<DesignPreviewPage />}
        />
      )}

      <Route
        path={ROUTES.NOT_FOUND}
        element={<NotFoundPage />}
      />

    </Routes>
  );
}
