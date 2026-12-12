import { lazy, Suspense } from "react";
import {
  Navigate,
  Routes,
  Route,
  useParams,
} from "react-router-dom";

import { ROUTES } from
  "@/shared/constants/routes.constants";

import { usePublicPagePath } from "@/features/cms/hooks/useAboutPath";

import HomePage from
  "@/features/home/pages/HomePage";

import DesignPreviewPage from
  "@/features/home/pages/DesignPreviewPage";

import NotFoundPage from
  "@/shared/components/feedback/NotFoundPage";

const AboutPage = lazy(() => import("@/features/about/pages/AboutPage"));
const ServicesPage = lazy(() => import("@/features/services/pages/ServicesPage"));

function CmsSlugPage() {
  const { slug } = useParams();
  const { path } = usePublicPagePath("services");
  return path === `/${slug}` ? <ServicesPage /> : <AboutPage />;
}

export default function AppRoutes() {
  return (
    <Routes>

      <Route
        path={ROUTES.HOME}
        element={<HomePage />}
      />

      <Route path={ROUTES.ABOUT} element={<Suspense fallback={<p role="status" className="p-6">Loading page…</p>}><AboutPage /></Suspense>} />
      <Route path={ROUTES.REQUEST_CHARTER} element={<Navigate to="/#charter-enquiry" replace />} />
      <Route path={ROUTES.SERVICES} element={<Suspense fallback={<p role="status" className="p-6">Loading services…</p>}><ServicesPage /></Suspense>} />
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
