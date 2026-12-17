import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import { ROUTES } from "@/shared/constants/routes.constants";
import AuthLayout from "@/layouts/AuthLayout";
import { RouteErrorBoundary } from "@/layouts/components/RouteOutlet";
import { FullPageLoader } from "@/shared/components/FullPageLoader";
import NotFoundPage from "@/pages/NotFoundPage";

import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

const AdminLayout = lazy(() => import("@/layouts/AdminLayout"));
const LoginPage = lazy(() => import("@/features/auth/pages/LoginPage"));

const DashboardPage = lazy(() => import("@/features/dashboard/pages/DashboardPage"));
const MediaPage = lazy(() => import("@/features/media/pages/MediaPage"));
const PagesPage = lazy(() => import("@/features/pages/pages/PagesPage"));
const EditPagePage = lazy(() => import("@/features/pages/pages/EditPagePage"));
const PageSectionsPage = lazy(() => import("@/features/sections/pages/PageSectionsPage"));
const BannersPage = lazy(() => import("@/features/banners/pages/BannersPage"));
const ServicesPage = lazy(() => import("@/features/services/pages/ServicesPage"));
const CreateServicePage = lazy(() => import("@/features/services/pages/CreateServicePage"));
const EditServicePage = lazy(() => import("@/features/services/pages/EditServicePage"));
const GalleryPage = lazy(() => import("@/features/gallery/pages/GalleryPage"));
const GalleryCategoriesPage = lazy(() => import("@/features/gallery/categories/pages/GalleryCategoriesPage"));
const BlogsPage = lazy(() => import("@/features/blogs/pages/BlogsPage"));
const CreateBlogPage = lazy(() => import("@/features/blogs/pages/CreateBlogPage"));
const EditBlogPage = lazy(() => import("@/features/blogs/pages/EditBlogPage"));
const BlogCategoriesPage = lazy(() => import("@/features/blogs/categories/pages/BlogCategoriesPage"));
const TestimonialsPage = lazy(() => import("@/features/testimonials/pages/TestimonialsPage"));
const FaqsPage = lazy(() => import("@/features/faqs/pages/FaqsPage"));
const NewslettersPage = lazy(() => import("@/features/newsletters/pages/NewslettersPage"));
const EnquiriesPage = lazy(() => import("@/features/enquiries/pages/EnquiriesPage"));
const EnquiryDetailsPage = lazy(() => import("@/features/enquiries/pages/EnquiryDetailsPage"));
const ContactsPage = lazy(() => import("@/features/contacts/pages/ContactsPage"));
const ContactDetailsPage = lazy(() => import("@/features/contacts/pages/ContactDetailsPage"));
const SettingsPage = lazy(() => import("@/features/settings/pages/SettingsPage"));
const ProfilePage = lazy(() => import("@/features/profile/pages/ProfilePage"));
const ChangePasswordPage = lazy(() => import("@/features/profile/pages/ChangePasswordPage"));

export default function AppRoutes() {
  return (
    <Routes>

      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route
            path={ROUTES.LOGIN}
            element={<LoginPage />}
          />
        </Route>
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={
          <RouteErrorBoundary>
            <Suspense fallback={<FullPageLoader message="Loading dashboard..." />}>
              <AdminLayout />
            </Suspense>
          </RouteErrorBoundary>
        }>
          <Route
            path={ROUTES.DASHBOARD}
            element={<DashboardPage />}
          />

          <Route
            path={ROUTES.MEDIA}
            element={<MediaPage />}
          />

          <Route
            path={ROUTES.PAGES}
            element={<PagesPage />}
          />

          <Route
            path={ROUTES.PAGE_EDIT}
            element={<EditPagePage />}
          />

          <Route
            path={ROUTES.PAGE_SECTIONS}
            element={<PageSectionsPage />}
          />

          <Route
            path={ROUTES.BANNERS}
            element={<BannersPage />}
          />

          <Route
            path={ROUTES.SERVICES}
            element={<ServicesPage />}
          />

          <Route
            path={ROUTES.SERVICE_CREATE}
            element={<CreateServicePage />}
          />

          <Route
            path={ROUTES.SERVICE_EDIT}
            element={<EditServicePage />}
          />

          <Route
            path={ROUTES.GALLERY}
            element={<GalleryPage />}
          />

          <Route
            path={ROUTES.GALLERY_CATEGORIES}
            element={<GalleryCategoriesPage />}
          />

          <Route
            path={ROUTES.BLOGS}
            element={<BlogsPage />}
          />

          <Route
            path={ROUTES.BLOG_CREATE}
            element={<CreateBlogPage />}
          />

          <Route
            path={ROUTES.BLOG_EDIT}
            element={<EditBlogPage />}
          />

          <Route
            path={ROUTES.BLOG_CATEGORIES}
            element={<BlogCategoriesPage />}
          />

          <Route
            path={ROUTES.TESTIMONIALS}
            element={<TestimonialsPage />}
          />

          <Route
            path={ROUTES.FAQS}
            element={<FaqsPage />}
          />

          <Route path={ROUTES.NEWSLETTERS} element={<NewslettersPage />} />
          <Route
            path={ROUTES.ENQUIRIES}
            element={<EnquiriesPage />}
          />

          <Route
            path={ROUTES.ENQUIRY_DETAILS}
            element={<EnquiryDetailsPage />}
          />

          <Route
            path={ROUTES.CONTACTS}
            element={<ContactsPage />}
          />

          <Route
            path={ROUTES.CONTACT_DETAILS}
            element={<ContactDetailsPage />}
          />

          <Route
            path={ROUTES.SETTINGS}
            element={<SettingsPage />}
          />

          <Route
            path={ROUTES.PROFILE}
            element={<ProfilePage />}
          />

          <Route
            path={ROUTES.CHANGE_PASSWORD}
            element={<ChangePasswordPage />}
          />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
