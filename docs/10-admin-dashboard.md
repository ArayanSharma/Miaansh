# 10. Admin Dashboard (`admin/`)

The Admin Dashboard is an independent React + Vite application (`Port: 5174`) providing authenticated staff and administrators with full control over CMS content, aviation services, enquiries, media, and access control.

---

## 1. Application Layouts & Navigation

- **`AuthLayout.jsx`**: Minimal centered layout for `/login`.
- **`AdminLayout.jsx`**: Authenticated shell combining:
  - `Sidebar.jsx` & `MobileSidebar.jsx` (driven by `shared/constants/navigation.js` and filtered by `usePermission`)
  - `Header.jsx` with `Breadcrumb.jsx` and `ProfileDropdown.jsx`
- **Route Guards (`admin/src/routes/`):**
  - `PublicRoute.jsx` — Redirects authenticated users away from `/login`
  - `ProtectedRoute.jsx` — Requires active authenticated user from `AuthContext`
  - `PermissionRoute.jsx` — Enforces module-level permission checks, redirecting to `UnauthorizedPage.jsx`

---

## 2. Admin Modules & Routes

| Module | Route (Planned) | Status | Key Capabilities |
| :--- | :--- | :--- | :--- |
| **Auth** | `/login` | Confirmed | `LoginForm`, `ChangePasswordForm`, `AuthContext` session hydration |
| **Dashboard** | `/` or `/dashboard` | Confirmed | `StatsCards` (summary counts), `RecentEnquiries` feed |
| **Pages** | `/pages`, `/pages/:id` | Confirmed | `PageTable`, `PageForm`, `PagePreview`, `PageSEOForm` `[Proposed]` |
| **Sections** | `/pages/:id/sections/:sectionId` | Confirmed | `SectionList`, `SectionOrder`, `SectionVisibility`, `editorRegistry` + 11 section editors |
| **Banners** | `/banners` | Confirmed | `BannerTable`, `BannerForm`, `BannerPreview`, Create/Edit dialogs |
| **Services** | `/services` | Confirmed | CRUD for aviation services, benefits, applications, and cover media |
| **Gallery & Categories** | `/gallery` | Confirmed | Image upload/selection, category management, ordering, visibility |
| **Blogs & Categories** | `/blogs` | Confirmed | Rich article management, category assignment, draft/publish workflow |
| **Testimonials** | `/testimonials` | Confirmed | Client quote, rating, designation, avatar, visibility |
| **FAQs** | `/faqs` | Confirmed | Question/answer pairs, ordering, visibility |
| **Charter Enquiries** | `/enquiries` | Confirmed | View submitted charter requests, update status (`new`, `in_review`, `contacted`, `closed`) |
| **Contact Messages** | `/contacts` | Confirmed | View contact submissions, mark read/resolved |
| **Media Library** | `/media` | Confirmed | Upload assets, browse grid, inspect usage/metadata, delete unused assets |
| **Users** | `/users` | Confirmed | `UserTable`, `UserFilters`, Create/Edit/Delete dialogs, role assignment |
| **Roles** | `/roles` | Confirmed | Role CRUD and permission assignment |
| **Permissions** | `/permissions` | **Proposed** | View/manage granular permission catalog |
| **Settings** | `/settings` | Confirmed | Global contact info, branding, logos, social links, footer text |
| **Profile** | `/profile` | Confirmed | Update current user profile and change password |
| **Activity Logs** | `/activity-logs` | **Proposed** | Read-only audit log table of admin actions |

---

## 3. Shared Admin Building Blocks (`admin/src/shared/`)

- **Components:** `DataTable`, `Pagination`, `SearchInput`, `PageHeader`, `StatusBadge`, `ConfirmDialog`, `EmptyState`, `ErrorState`, `Loader`, `ImageUpload`, `MediaPicker`, `PermissionGuard`.
- **Form Controls (React Hook Form + Zod):** `FormInput`, `FormSelect`, `FormSwitch`, `FormTextarea`.
- **Hooks:** `useDebounce`, `useDisclosure`, `usePagination`, `usePermission`.
- **Utils:** `formatDate`, `getErrorMessage`.

> [!NOTE]
> Currently, `admin/src/features/` contains scaffolded files for `auth`, `banners`, `dashboard`, `pages`, `sections`, and `users`, while `activity-logs`, `blogs`, `contacts`, `enquiries`, `faqs`, `gallery`, `media`, `permissions`, `profile`, `roles`, `services`, `settings`, and `testimonials` exist as empty feature directories to be populated during Phase 4.
