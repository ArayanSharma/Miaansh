# 18. Task Tracker

**Overall Progress:** `0%` (`0 / 36` tasks completed)

> [!IMPORTANT]
> Do **not** mark any task complete (`[x]`) until its implementation is finished, verified by tests/builds per [15-testing-strategy.md](./15-testing-strategy.md), and relevant docs are updated.

---

## Phase 0: Documentation (`0 / 6`)
- [ ] Project requirements reviewed and confirmed (including proposed features)
- [ ] System architecture and pending decisions finalized (media storage, deployment platform)
- [ ] Database design (`06-database-design.md`) reviewed and approved
- [ ] API contracts (`07-api-documentation.md`) reviewed and approved
- [ ] `AGENTS.md` and coding standards (`14-coding-standards.md`) reviewed and approved
- [ ] Explicit user approval received to start Phase 1 development

## Phase 1: Backend Foundation (`0 / 5`)
- [ ] Server initialization (`server/package.json` ES Modules, dependencies)
- [ ] MongoDB connection (`config/db.js`)
- [ ] Environment configuration (`config/env.js`, `.env.example`)
- [ ] Express setup (`app.js`, `server.js`, `cors.js`, Helmet, rate limiting, health route)
- [ ] Common utilities and core middlewares (`ApiError`, `ApiResponse`, `asyncHandler`, `validate`, `error`, `notFound`)

## Phase 2: Authentication & RBAC (`0 / 5`)
- [ ] User model (`user.model.js`)
- [ ] Roles and permissions (`role.model.js`, `permission.model.js`, `roles.seed.js`, `permissions.seed.js`)
- [ ] JWT and sessions (`session.model.js`, `auth.service.js`, `auth.controller.js`, HTTP-only cookies)
- [ ] Authentication and RBAC middleware (`auth.middleware.js`, `permission.middleware.js`)
- [ ] User CRUD (`users` module + `admin.seed.js` + auth/RBAC tests)

## Phase 3: CMS Backend (`0 / 6`)
- [ ] Media management (`media` module + Multer + approved storage provider)
- [ ] Pages and sections (`pages` and `sections` modules + section schemas + seeds)
- [ ] Banners and services (`banners` and `services` modules, admin + public routes)
- [ ] Blogs, gallery, FAQs, and testimonials (including `blogs/categories` and `gallery/categories`)
- [ ] Enquiries, contacts, settings, and dashboard (`enquiries`, `contacts`, `settings`, `dashboard`)
- [ ] API testing (unit & integration test suites in `server/tests/`)

## Phase 4: Admin Dashboard (`0 / 5`)
- [ ] React, Tailwind CSS, `shadcn/ui`, `lucide-react`, and Axios setup
- [ ] Admin layout (`AdminLayout`, `AuthLayout`, `Sidebar`, `Header`, route guards)
- [ ] Authentication integration (`LoginPage`, `AuthContext`, `ChangePasswordForm`, `DashboardPage`)
- [ ] CMS editors (`PagesListPage`, `EditPage`, `EditSectionPage`, `editorRegistry`, section editors, `MediaPicker`)
- [ ] Management modules (`banners`, `services`, `blogs`, `gallery`, `faqs`, `testimonials`, `enquiries`, `contacts`, `users`, `roles`, `settings`, `profile`)

## Phase 5: Client Website (`0 / 5`)
- [ ] Figma design tokens verified and implemented (Tailwind theme, typography, `MainLayout`)
- [ ] Public pages (`HomePage`, `AboutPage`, `ServicesPage`, `ServiceDetailsPage`, `BlogsPage`, `BlogDetailsPage`, `GalleryPage`)
- [ ] Dynamic CMS integration (`SectionRenderer`, `sectionRegistry`, `usePageContent`, `SettingsContext`)
- [ ] Contact and charter forms (`ContactPage`, `RequestCharterPage`, Zod validation)
- [ ] Responsive design and cross-viewport verification

## Phase 6: Production (`0 / 4`)
- [ ] Security testing (cookies, CSRF, RBAC, rate limits, upload validation)
- [ ] End-to-end integration testing (`client` ↔ `server` ↔ `admin`)
- [ ] SEO metadata and performance optimization (`OptimizedImage`, production builds)
- [ ] Production deployment and smoke verification
