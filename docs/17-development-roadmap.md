# 17. Development Roadmap

This roadmap defines the phase-wise execution order for **Miaansh Aviation**. Implementation must proceed sequentially by phase and **must not begin** until Phase 0 documentation is reviewed and explicitly approved.

---

## Delivery Workflow

```mermaid
flowchart LR
    P0["Phase 0: Documentation & Approval"] --> P1["Phase 1: Backend Foundation"]
    P1 --> P2["Phase 2: Auth, RBAC & Users"]
    P2 --> P3["Phase 3: CMS Backend & APIs"]
    P3 --> P4["Phase 4: Admin Dashboard"]
    P4 --> P5["Phase 5: Client Website"]
    P5 --> P6["Phase 6: Testing, Security & Deployment"]
```

---

## Phase Breakdown

### Phase 0: Documentation & Stakeholder Sign-Off (6 Milestones)
- Finalize project requirements (confirm proposed features: activity logs, granular permissions, SEO fields, legal pages).
- Finalize system architecture & pending decisions (media storage provider, deployment platform).
- Verify database schemas & indexes (`06-database-design.md`).
- Review versioned API contracts (`07-api-documentation.md`).
- Establish `AGENTS.md` and coding standards.
- Stakeholder review and explicit approval to begin Phase 1.

### Phase 1: Backend Foundation (5 Milestones)
- Initialize `server/package.json` (ES Modules) and core dependencies.
- Implement `env.js` and `db.js` (MongoDB connection).
- Configure `app.js`, `server.js`, `cors.js`, Helmet, rate limiting, and CSRF setup.
- Implement `common/utils/` (`ApiError`, `ApiResponse`, `asyncHandler`, `logger`, `pagination`, `generateSlug`, `generateToken`, `sanitizeContent`).
- Implement `common/middlewares/` (`error`, `notFound`, `validate`) and `/api/v1/health`.

### Phase 2: Authentication, RBAC & User Management (5 Milestones)
- Implement `user.model.js`, `role.model.js`, `session.model.js` (and `permission.model.js` if confirmed).
- Implement `auth.service.js`, `auth.controller.js`, `auth.routes.js`, and HTTP-only cookie helpers.
- Implement `auth.middleware.js` and `permission.middleware.js`.
- Implement `users` and `roles` CRUD modules + seeders (`roles.seed.js`, `permissions.seed.js`, `admin.seed.js`).
- Write unit and integration tests for Auth, Sessions, RBAC, and Users.

### Phase 3: CMS Backend & REST APIs (6 Milestones)
- Implement `media` module + Multer upload pipeline (`storage.js` per approved provider).
- Implement `pages` and `sections` modules with section-type Zod schemas + seeders.
- Implement `banners` and `services` modules (admin + public routes).
- Implement `blogs` (+ categories), `gallery` (+ categories), `faqs`, and `testimonials`.
- Implement `enquiries`, `contacts`, `settings`, `dashboard` (and `activity-logs` if confirmed).
- Complete backend integration tests ensuring public routes expose only published/visible records.

### Phase 4: Admin Dashboard (`admin/`, 5 Milestones)
- Configure Tailwind CSS, `shadcn/ui`, `lucide-react`, Axios (`axiosInstance.js`), and React Router DOM.
- Build `AuthLayout`, `AdminLayout` (`Sidebar`, `Header`, `Breadcrumb`), and route guards.
- Integrate `auth` (`LoginPage`, `AuthContext`, token refresh) and `dashboard` (`StatsCards`, `RecentEnquiries`).
- Build CMS editors (`PagesListPage`, `EditPage`, `EditSectionPage`, `editorRegistry`, 11 section editors, `MediaPicker`).
- Build remaining management modules (`banners`, `services`, `blogs`, `gallery`, `faqs`, `testimonials`, `enquiries`, `contacts`, `users`, `roles`, `settings`, `profile`).

### Phase 5: Public Client Website (`client/`, 5 Milestones)
- Configure Tailwind CSS, `shadcn/ui`, `lucide-react`, `SettingsContext`, and verified Figma design tokens.
- Build `MainLayout` (`Navbar`, `MobileNavbar`, `Footer`, `SocialLinks`) and shared components.
- Implement `SectionRenderer` + `sectionRegistry` and wire dynamic `HomePage` and `AboutPage`.
- Implement `ServicesPage`, `ServiceDetailsPage`, `BlogsPage`, `BlogDetailsPage`, and `GalleryPage`.
- Implement `RequestCharterPage` (`CharterForm`), `ContactPage` (`ContactForm`), `FAQSection`, `TestimonialCarousel`, and responsive QA.

### Phase 6: Testing, Security, Performance & Deployment (4 Milestones)
- Run full security audit (CORS, cookies, CSRF, rate limits, Zod validation, upload restrictions).
- Run end-to-end integration verification across `server`, `admin`, and `client`.
- Optimize SEO metadata, image loading (`OptimizedImage`), and production Vite builds.
- Deploy backend, database, media storage, `admin`, and `client` to the approved platform.
