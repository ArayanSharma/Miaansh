# 05. Folder Structure

This document captures the baseline folder and file structure for `miaansh-aviation` (`admin/`, `client/`, `server/`, `docs/`, and root configuration files).

> **Baseline Note:** The trees below reflect the scaffolded workspace structure. Generated directories (`node_modules/`, `dist/`, `.vite/`) are excluded.

---

## 1. Root Repository Layout

```text
miaansh-aviation/
├── admin/          # Admin Dashboard & CMS (React + Vite, Port 5174)
├── client/         # Public Website (React + Vite, Port 5173)
├── server/         # Backend REST API (Node.js + Express + MongoDB, Port 5000)
├── docs/           # Technical documentation (01–18)
├── AGENTS.md       # Mandatory AI coding agent rules
├── README.md       # Repository overview and setup guide
└── .gitignore      # Root git ignore rules (TBD if initialized at root)
```

---

## 2. `server/` Folder Structure

```text
server/
├── src/
│   ├── common/
│   │   ├── constants/
│   │   │   ├── mediaTypes.js
│   │   │   ├── permissions.js
│   │   │   ├── roles.js
│   │   │   └── status.js
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js
│   │   │   ├── csrf.middleware.js
│   │   │   ├── error.middleware.js
│   │   │   ├── notFound.middleware.js
│   │   │   ├── permission.middleware.js
│   │   │   ├── rateLimit.middleware.js
│   │   │   ├── upload.middleware.js
│   │   │   └── validate.middleware.js
│   │   ├── utils/
│   │   │   ├── ApiError.js
│   │   │   ├── ApiResponse.js
│   │   │   ├── asyncHandler.js
│   │   │   ├── generateSlug.js
│   │   │   ├── generateToken.js
│   │   │   ├── logger.js
│   │   │   ├── pagination.js
│   │   │   └── sanitizeContent.js
│   │   └── validators/
│   │       └── common.validator.js
│   ├── config/
│   │   ├── cors.js
│   │   ├── db.js
│   │   ├── env.js
│   │   └── storage.js
│   ├── modules/
│   │   ├── activity-logs/          # Proposed module
│   │   │   ├── activityLog.controller.js
│   │   │   ├── activityLog.model.js
│   │   │   ├── activityLog.routes.js
│   │   │   └── activityLog.service.js
│   │   ├── auth/
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.service.js
│   │   │   ├── auth.utils.js
│   │   │   ├── auth.validator.js
│   │   │   └── session.model.js
│   │   ├── banners/
│   │   │   ├── banner.admin.routes.js
│   │   │   ├── banner.controller.js
│   │   │   ├── banner.model.js
│   │   │   ├── banner.public.routes.js
│   │   │   ├── banner.service.js
│   │   │   └── banner.validator.js
│   │   ├── blogs/
│   │   │   ├── categories/
│   │   │   │   ├── category.controller.js
│   │   │   │   ├── category.model.js
│   │   │   │   ├── category.routes.js
│   │   │   │   ├── category.service.js
│   │   │   │   └── category.validator.js
│   │   │   ├── blog.admin.routes.js
│   │   │   ├── blog.controller.js
│   │   │   ├── blog.model.js
│   │   │   ├── blog.public.routes.js
│   │   │   ├── blog.service.js
│   │   │   └── blog.validator.js
│   │   ├── contacts/
│   │   │   ├── contact.admin.routes.js
│   │   │   ├── contact.controller.js
│   │   │   ├── contact.model.js
│   │   │   ├── contact.public.routes.js
│   │   │   ├── contact.service.js
│   │   │   └── contact.validator.js
│   │   ├── dashboard/
│   │   │   ├── dashboard.controller.js
│   │   │   ├── dashboard.routes.js
│   │   │   └── dashboard.service.js
│   │   ├── enquiries/
│   │   │   ├── enquiry.admin.routes.js
│   │   │   ├── enquiry.controller.js
│   │   │   ├── enquiry.model.js
│   │   │   ├── enquiry.public.routes.js
│   │   │   ├── enquiry.service.js
│   │   │   └── enquiry.validator.js
│   │   ├── faqs/
│   │   │   ├── faq.admin.routes.js
│   │   │   ├── faq.controller.js
│   │   │   ├── faq.model.js
│   │   │   ├── faq.public.routes.js
│   │   │   ├── faq.service.js
│   │   │   └── faq.validator.js
│   │   ├── gallery/
│   │   │   ├── categories/
│   │   │   │   ├── category.controller.js
│   │   │   │   ├── category.model.js
│   │   │   │   ├── category.routes.js
│   │   │   │   ├── category.service.js
│   │   │   │   └── category.validator.js
│   │   │   ├── gallery.admin.routes.js
│   │   │   ├── gallery.controller.js
│   │   │   ├── gallery.model.js
│   │   │   ├── gallery.public.routes.js
│   │   │   ├── gallery.service.js
│   │   │   └── gallery.validator.js
│   │   ├── media/
│   │   │   ├── media.controller.js
│   │   │   ├── media.model.js
│   │   │   ├── media.routes.js
│   │   │   ├── media.service.js
│   │   │   ├── media.utils.js
│   │   │   └── media.validator.js
│   │   ├── pages/
│   │   │   ├── page.admin.routes.js
│   │   │   ├── page.controller.js
│   │   │   ├── page.model.js
│   │   │   ├── page.public.routes.js
│   │   │   ├── page.service.js
│   │   │   └── page.validator.js
│   │   ├── permissions/            # Proposed granular permissions
│   │   │   ├── permission.controller.js
│   │   │   ├── permission.model.js
│   │   │   ├── permission.routes.js
│   │   │   ├── permission.service.js
│   │   │   └── permission.validator.js
│   │   ├── roles/
│   │   │   ├── role.controller.js
│   │   │   ├── role.model.js
│   │   │   ├── role.routes.js
│   │   │   ├── role.service.js
│   │   │   └── role.validator.js
│   │   ├── sections/
│   │   │   ├── schemas/
│   │   │   │   ├── about.schema.js
│   │   │   │   ├── cta.schema.js
│   │   │   │   ├── features.schema.js
│   │   │   │   ├── founder.schema.js
│   │   │   │   ├── hero.schema.js
│   │   │   │   └── visionMission.schema.js
│   │   │   ├── section.constants.js
│   │   │   ├── section.controller.js
│   │   │   ├── section.model.js
│   │   │   ├── section.routes.js
│   │   │   ├── section.service.js
│   │   │   └── section.validator.js
│   │   ├── services/
│   │   │   ├── service.admin.routes.js
│   │   │   ├── service.controller.js
│   │   │   ├── service.model.js
│   │   │   ├── service.public.routes.js
│   │   │   ├── service.service.js
│   │   │   └── service.validator.js
│   │   ├── settings/
│   │   │   ├── setting.admin.routes.js
│   │   │   ├── setting.controller.js
│   │   │   ├── setting.model.js
│   │   │   ├── setting.public.routes.js
│   │   │   ├── setting.service.js
│   │   │   └── setting.validator.js
│   │   ├── testimonials/
│   │   │   ├── testimonial.admin.routes.js
│   │   │   ├── testimonial.controller.js
│   │   │   ├── testimonial.model.js
│   │   │   ├── testimonial.public.routes.js
│   │   │   ├── testimonial.service.js
│   │   │   └── testimonial.validator.js
│   │   └── users/
│   │       ├── user.controller.js
│   │       ├── user.model.js
│   │       ├── user.routes.js
│   │       ├── user.service.js
│   │       └── user.validator.js
│   ├── routes/
│   │   ├── admin.routes.js
│   │   ├── index.js
│   │   └── public.routes.js
│   ├── seeds/
│   │   ├── admin.seed.js
│   │   ├── index.js
│   │   ├── pages.seed.js
│   │   ├── permissions.seed.js
│   │   ├── roles.seed.js
│   │   ├── sections.seed.js
│   │   └── settings.seed.js
│   ├── app.js
│   └── server.js
├── tests/
│   ├── helpers/
│   ├── integration/
│   └── unit/
├── uploads/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## 3. `admin/` Folder Structure

```text
admin/
├── public/
│   └── favicon.ico
├── src/
│   ├── api/
│   │   └── axiosInstance.js
│   ├── assets/
│   │   ├── fonts/
│   │   ├── images/
│   │   └── logos/
│   ├── components/
│   │   └── ui/
│   │       ├── alert.jsx
│   │       ├── badge.jsx
│   │       ├── button.jsx
│   │       ├── card.jsx
│   │       ├── dialog.jsx
│   │       ├── input.jsx
│   │       ├── select.jsx
│   │       ├── sheet.jsx
│   │       ├── skeleton.jsx
│   │       └── table.jsx
│   ├── features/
│   │   ├── activity-logs/          # Scaffold directory (awaiting files)
│   │   ├── auth/
│   │   │   ├── api/authApi.js
│   │   │   ├── components/
│   │   │   │   ├── ChangePasswordForm.jsx
│   │   │   │   └── LoginForm.jsx
│   │   │   ├── context/AuthContext.jsx
│   │   │   ├── hooks/useAuth.js
│   │   │   ├── pages/LoginPage.jsx
│   │   │   └── schemas/authSchema.js
│   │   ├── banners/
│   │   │   ├── api/bannerApi.js
│   │   │   ├── components/
│   │   │   │   ├── BannerForm.jsx
│   │   │   │   ├── BannerPreview.jsx
│   │   │   │   ├── BannerTable.jsx
│   │   │   │   ├── CreateBannerDialog.jsx
│   │   │   │   └── EditBannerDialog.jsx
│   │   │   ├── hooks/useBanners.js
│   │   │   ├── pages/BannersPage.jsx
│   │   │   └── schemas/bannerSchema.js
│   │   ├── blogs/                  # Scaffold directory (awaiting files)
│   │   ├── contacts/               # Scaffold directory (awaiting files)
│   │   ├── dashboard/
│   │   │   ├── api/dashboardApi.js
│   │   │   ├── components/
│   │   │   │   ├── RecentEnquiries.jsx
│   │   │   │   └── StatsCards.jsx
│   │   │   ├── hooks/useDashboard.js
│   │   │   └── pages/DashboardPage.jsx
│   │   ├── enquiries/              # Scaffold directory (awaiting files)
│   │   ├── faqs/                   # Scaffold directory (awaiting files)
│   │   ├── gallery/                # Scaffold directory (awaiting files)
│   │   ├── media/                  # Scaffold directory (awaiting files)
│   │   ├── pages/
│   │   │   ├── api/pageApi.js
│   │   │   ├── components/
│   │   │   │   ├── PageForm.jsx
│   │   │   │   ├── PagePreview.jsx
│   │   │   │   ├── PageSEOForm.jsx
│   │   │   │   └── PageTable.jsx
│   │   │   ├── hooks/
│   │   │   │   ├── usePageDetails.js
│   │   │   │   └── usePages.js
│   │   │   ├── pages/
│   │   │   │   ├── EditPage.jsx
│   │   │   │   └── PagesListPage.jsx
│   │   │   └── schemas/pageSchema.js
│   │   ├── permissions/            # Scaffold directory (awaiting files)
│   │   ├── profile/                # Scaffold directory (awaiting files)
│   │   ├── roles/                  # Scaffold directory (awaiting files)
│   │   ├── sections/
│   │   │   ├── api/sectionApi.js
│   │   │   ├── components/
│   │   │   │   ├── SectionCard.jsx
│   │   │   │   ├── SectionForm.jsx
│   │   │   │   ├── SectionList.jsx
│   │   │   │   ├── SectionOrder.jsx
│   │   │   │   ├── SectionPreview.jsx
│   │   │   │   └── SectionVisibility.jsx
│   │   │   ├── editors/
│   │   │   │   ├── AboutEditor.jsx
│   │   │   │   ├── BlogsEditor.jsx
│   │   │   │   ├── CTAEditor.jsx
│   │   │   │   ├── FAQEditor.jsx
│   │   │   │   ├── FeaturesEditor.jsx
│   │   │   │   ├── FounderEditor.jsx
│   │   │   │   ├── GalleryEditor.jsx
│   │   │   │   ├── HeroEditor.jsx
│   │   │   │   ├── ServicesEditor.jsx
│   │   │   │   ├── TestimonialsEditor.jsx
│   │   │   │   └── VisionMissionEditor.jsx
│   │   │   ├── hooks/useSections.js
│   │   │   ├── pages/EditSectionPage.jsx
│   │   │   ├── schemas/sectionSchema.js
│   │   │   └── editorRegistry.js
│   │   ├── services/               # Scaffold directory (awaiting files)
│   │   ├── settings/               # Scaffold directory (awaiting files)
│   │   ├── testimonials/           # Scaffold directory (awaiting files)
│   │   └── users/
│   │       ├── api/userApi.js
│   │       ├── components/
│   │       │   ├── CreateUserDialog.jsx
│   │       │   ├── DeleteUserDialog.jsx
│   │       │   ├── EditUserDialog.jsx
│   │       │   ├── UserFilters.jsx
│   │       │   ├── UserForm.jsx
│   │       │   └── UserTable.jsx
│   │       ├── hooks/useUsers.js
│   │       ├── pages/UsersPage.jsx
│   │       └── schemas/userSchema.js
│   ├── layouts/
│   │   ├── components/
│   │   │   ├── Breadcrumb.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── MobileSidebar.jsx
│   │   │   ├── ProfileDropdown.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── AdminLayout.jsx
│   │   └── AuthLayout.jsx
│   ├── lib/
│   │   └── utils.js
│   ├── pages/
│   │   ├── NotFoundPage.jsx
│   │   └── UnauthorizedPage.jsx
│   ├── routes/
│   │   ├── AppRoutes.jsx
│   │   ├── PermissionRoute.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── PublicRoute.jsx
│   ├── shared/
│   │   ├── components/
│   │   │   ├── ConfirmDialog.jsx
│   │   │   ├── DataTable.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── ErrorState.jsx
│   │   │   ├── ImageUpload.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── MediaPicker.jsx
│   │   │   ├── PageHeader.jsx
│   │   │   ├── Pagination.jsx
│   │   │   ├── PermissionGuard.jsx
│   │   │   ├── SearchInput.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── constants/
│   │   │   ├── navigation.js
│   │   │   ├── permissions.js
│   │   │   ├── roles.js
│   │   │   └── status.js
│   │   ├── forms/
│   │   │   ├── FormInput.jsx
│   │   │   ├── FormSelect.jsx
│   │   │   ├── FormSwitch.jsx
│   │   │   └── FormTextarea.jsx
│   │   ├── hooks/
│   │   │   ├── useDebounce.js
│   │   │   ├── useDisclosure.js
│   │   │   ├── usePagination.js
│   │   │   └── usePermission.js
│   │   └── utils/
│   │       ├── formatDate.js
│   │       └── getErrorMessage.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env
├── .env.example
├── .gitignore
├── components.json
├── eslint.config.js
├── index.html
├── jsconfig.json
├── package.json
├── package-lock.json
└── vite.config.js
```

---

## 4. `client/` Folder Structure

```text
client/
├── public/
│   ├── favicon.ico
│   └── robots.txt
├── src/
│   ├── api/
│   │   └── axiosInstance.js
│   ├── assets/
│   │   ├── fonts/
│   │   ├── images/
│   │   └── logos/
│   ├── components/
│   │   └── ui/
│   │       ├── accordion.jsx
│   │       ├── alert.jsx
│   │       ├── button.jsx
│   │       ├── card.jsx
│   │       ├── carousel.jsx
│   │       ├── dialog.jsx
│   │       ├── input.jsx
│   │       ├── select.jsx
│   │       ├── sheet.jsx
│   │       └── textarea.jsx
│   ├── features/
│   │   ├── about/
│   │   │   ├── components/
│   │   │   │   ├── CompanyIntroduction.jsx
│   │   │   │   ├── FounderProfile.jsx
│   │   │   │   ├── OurStrengths.jsx
│   │   │   │   └── VisionMission.jsx
│   │   │   └── pages/AboutPage.jsx
│   │   ├── banners/
│   │   │   ├── api/bannerApi.js
│   │   │   ├── components/BannerSlider.jsx
│   │   │   └── hooks/useBanners.js
│   │   ├── blogs/
│   │   │   ├── api/blogApi.js
│   │   │   ├── components/
│   │   │   │   ├── BlogCard.jsx
│   │   │   │   ├── BlogContent.jsx
│   │   │   │   ├── BlogGrid.jsx
│   │   │   │   └── RelatedBlogs.jsx
│   │   │   ├── hooks/
│   │   │   │   ├── useBlogDetails.js
│   │   │   │   └── useBlogs.js
│   │   │   └── pages/
│   │   │       ├── BlogDetailsPage.jsx
│   │   │       └── BlogsPage.jsx
│   │   ├── cms/
│   │   │   ├── api/pageApi.js
│   │   │   ├── components/SectionRenderer.jsx
│   │   │   ├── hooks/usePageContent.js
│   │   │   └── sectionRegistry.js
│   │   ├── contact/
│   │   │   ├── api/contactApi.js
│   │   │   ├── components/
│   │   │   │   ├── ContactForm.jsx
│   │   │   │   ├── ContactInformation.jsx
│   │   │   │   └── ContactMap.jsx
│   │   │   ├── pages/ContactPage.jsx
│   │   │   └── schemas/contactSchema.js
│   │   ├── enquiries/
│   │   │   ├── api/enquiryApi.js
│   │   │   ├── components/
│   │   │   │   ├── CharterForm.jsx
│   │   │   │   └── EnquirySection.jsx
│   │   │   ├── pages/RequestCharterPage.jsx
│   │   │   └── schemas/enquirySchema.js
│   │   ├── faqs/
│   │   │   ├── api/faqApi.js
│   │   │   ├── components/
│   │   │   │   ├── FAQAccordion.jsx
│   │   │   │   └── FAQSection.jsx
│   │   │   └── hooks/useFAQs.js
│   │   ├── gallery/
│   │   │   ├── api/galleryApi.js
│   │   │   ├── components/
│   │   │   │   ├── GalleryCard.jsx
│   │   │   │   ├── GalleryFilters.jsx
│   │   │   │   ├── GalleryGrid.jsx
│   │   │   │   └── GalleryLightbox.jsx
│   │   │   ├── hooks/useGallery.js
│   │   │   └── pages/GalleryPage.jsx
│   │   ├── home/
│   │   │   ├── components/
│   │   │   │   ├── AboutSection.jsx
│   │   │   │   ├── BlogsSection.jsx
│   │   │   │   ├── FounderSection.jsx
│   │   │   │   ├── GallerySection.jsx
│   │   │   │   ├── HeroSection.jsx
│   │   │   │   ├── ServicesSection.jsx
│   │   │   │   ├── StrengthsSection.jsx
│   │   │   │   └── TestimonialsSection.jsx
│   │   │   └── pages/HomePage.jsx
│   │   ├── legal/                  # Proposed legal pages
│   │   │   └── pages/
│   │   │       ├── PrivacyPolicyPage.jsx
│   │   │       └── TermsPage.jsx
│   │   ├── services/
│   │   │   ├── api/serviceApi.js
│   │   │   ├── components/
│   │   │   │   ├── RelatedServices.jsx
│   │   │   │   ├── ServiceApplications.jsx
│   │   │   │   ├── ServiceBenefits.jsx
│   │   │   │   ├── ServiceCard.jsx
│   │   │   │   ├── ServiceGrid.jsx
│   │   │   │   └── ServiceOverview.jsx
│   │   │   ├── hooks/
│   │   │   │   ├── useServiceDetails.js
│   │   │   │   └── useServices.js
│   │   │   └── pages/
│   │   │       ├── ServiceDetailsPage.jsx
│   │   │       └── ServicesPage.jsx
│   │   ├── settings/
│   │   │   ├── api/settingApi.js
│   │   │   ├── context/SettingsContext.jsx
│   │   │   └── hooks/useSettings.js
│   │   └── testimonials/
│   │       ├── api/testimonialApi.js
│   │       ├── components/
│   │       │   ├── TestimonialCard.jsx
│   │       │   └── TestimonialCarousel.jsx
│   │       └── hooks/useTestimonials.js
│   ├── layouts/
│   │   ├── components/
│   │   │   ├── Footer.jsx
│   │   │   ├── MobileNavbar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── SocialLinks.jsx
│   │   └── MainLayout.jsx
│   ├── lib/
│   │   └── utils.js
│   ├── pages/
│   │   └── NotFoundPage.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── shared/
│   │   ├── components/
│   │   │   ├── Container.jsx
│   │   │   ├── CTABanner.jsx
│   │   │   ├── CTAButton.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── ErrorState.jsx
│   │   │   ├── FeatureCard.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── OptimizedImage.jsx
│   │   │   ├── PageBanner.jsx
│   │   │   ├── ScrollToTop.jsx
│   │   │   ├── SectionHeading.jsx
│   │   │   └── SEO.jsx
│   │   ├── constants/
│   │   │   └── routes.js
│   │   ├── hooks/
│   │   │   └── useDebounce.js
│   │   └── utils/
│   │       ├── formatDate.js
│   │       └── getErrorMessage.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env
├── .env.example
├── .gitignore
├── components.json
├── eslint.config.js
├── index.html
├── jsconfig.json
├── package.json
├── package-lock.json
└── vite.config.js
```

---

## 5. `docs/` Structure

```text
docs/
├── 01-project-overview.md
├── 02-project-requirements.md
├── 03-technology-stack.md
├── 04-system-architecture.md
├── 05-folder-structure.md
├── 06-database-design.md
├── 07-api-documentation.md
├── 08-authentication-rbac.md
├── 09-cms-architecture.md
├── 10-admin-dashboard.md
├── 11-client-website.md
├── 12-ui-design-guidelines.md
├── 13-security-guidelines.md
├── 14-coding-standards.md
├── 15-testing-strategy.md
├── 16-deployment-guide.md
├── 17-development-roadmap.md
└── 18-task-tracker.md
```
