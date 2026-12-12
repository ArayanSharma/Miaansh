# 02. Project Requirements

This document defines the **confirmed functional requirements**, **proposed features requiring confirmation**, **non-functional requirements**, and **explicit out-of-scope constraints** for Miaansh Aviation.

---

## 1. Confirmed Functional Requirements

### 1.1 Authentication & Session Management
- Admins and staff log in with credentials against `/api/v1/auth`.
- Sessions are backed by JWTs delivered in **HTTP-only cookies** and tracked in a persistent `Session` store.
- Support login, logout, token refresh, current-user retrieval, and password change.

### 1.2 User, Role & Permission Management (RBAC)
- Manage admin and staff user accounts (create, list, filter, update, activate/deactivate, delete).
- Assign roles to users and enforce Role-Based Access Control (RBAC) on backend routes and frontend navigation/guards.

### 1.3 Dashboard Statistics
- Display high-level summary metrics (counts of published pages/services/blogs, enquiries, contact messages) and recent charter enquiries on the Admin Dashboard.

### 1.4 Dynamic Page & Section CMS
- Manage structured website pages (e.g., Home, About, Services, Contact) without editing frontend code.
- Manage dynamic sections attached to pages:
  - Edit section headings, subheadings, descriptions, images, button labels, and button links.
  - Toggle section visibility (`isVisible` / published state).
  - Reorder sections (`order` / `displayOrder`).
- **Supported Section Schemas (from baseline):** `hero`, `about`, `features`, `founder`, `visionMission`, `cta` (plus dynamic data-backed sections for `services`, `blogs`, `gallery`, `faqs`, and `testimonials`).
- Public APIs must return **only published and visible** pages and sections.

### 1.5 Banner Management
- Create, edit, preview, reorder, activate/deactivate, and delete promotional/hero banners.

### 1.6 Aviation Services & Charter Enquiries
- Manage aviation service listings and detailed service pages (overview, benefits, applications, related services).
- Accept charter enquiry submissions from the public website (`RequestCharterPage` / `CharterForm`) and allow admins to view and manage enquiry statuses.

### 1.7 Gallery & Gallery Categories
- Organize gallery media into categories (`gallery/categories`), filterable on the public Gallery page with lightbox viewing.

### 1.8 Blogs & Blog Categories
- Create, edit, categorize, publish/unpublish, and delete blog articles (`blogs/categories`), displayed on the public blog listing and detail pages with related articles.

### 1.9 Testimonials & FAQs
- Manage client testimonials (displayed in a public carousel) and frequently asked questions (displayed in a public accordion).

### 1.10 Contact Messages
- Capture public contact form submissions and allow admins to view, manage, and update message status.

### 1.11 Media Library
- Upload images via Multer, browse/select existing media in a `MediaPicker` within CMS editors, and manage uploaded assets.

### 1.12 Website Settings & Admin Profile
- Manage global website settings (contact info, address, social links, branding/logos, footer text) consumed globally by the public site (`SettingsContext`).
- Allow logged-in admins to view/update their own profile and change their password.

---

## 2. Proposed Features (Requiring Stakeholder Confirmation)

> [!IMPORTANT]
> The following modules/fields appear in the scaffolded repository structure or requirement discussions and are classified as **Proposed**. They must be confirmed before full implementation.

| Feature | Scaffold Presence | Description | Status |
| :--- | :--- | :--- | :--- |
| **Activity Logs** | `server/src/modules/activity-logs/`, `admin/src/features/activity-logs/` | Audit trail of admin mutations (user, action, target resource, timestamp). | Proposed |
| **Granular Permissions** | `server/src/modules/permissions/`, `admin/src/features/permissions/` | Fine-grained permission keys (`module:action`, e.g., `blogs:publish`) beyond coarse roles. | Proposed |
| **SEO Fields** | `admin/src/features/pages/components/PageSEOForm.jsx`, `client/src/shared/components/SEO.jsx` | Per-page and per-article `metaTitle`, `metaDescription`, `metaKeywords`, `ogImage`, and canonical URL. | Proposed |
| **Legal Pages** | `client/src/features/legal/pages/PrivacyPolicyPage.jsx`, `TermsPage.jsx` | CMS-backed or static Privacy Policy and Terms & Conditions pages. | Proposed |

---

## 3. Non-Functional Requirements

| Category | Requirement |
| :--- | :--- |
| **Security** | HTTP-only cookie JWTs, bcrypt password hashing, server-side Zod validation, backend RBAC enforcement, Helmet headers, strict CORS, rate limiting, and content sanitization. |
| **Modularity** | Feature-Based Architecture in `admin/` and `client/`; Controller–Service–Model pattern in `server/`. |
| **Responsiveness** | Mobile-first responsive layouts across `client/` and `admin/` matching Figma breakpoints (exact tokens **TBD**). |
| **Accessibility** | Semantic HTML, keyboard-accessible dialogs/accordions/forms (`shadcn/ui`), proper `alt` attributes, and ARIA labels. |
| **Consistency** | Standardized `ApiResponse` envelope, centralized error handling (`ApiError`), and unified pagination/filtering conventions. |
| **Maintainability** | ES Modules everywhere, no TypeScript, no prohibited libraries, and synchronized documentation in `docs/`. |

---

## 4. Explicit Constraints & Out-of-Scope Items

1. **No Unrestricted Page Builder:** Admins edit structured, schema-defined sections—never arbitrary drag-and-drop HTML/CSS layouts.
2. **No Prohibited Libraries:** TypeScript, TanStack Query, Nodemailer, Sonner, and React Icons are strictly forbidden.
3. **No Unapproved Media/Hosting Assumptions:** Media storage (Cloudinary vs. persistent local storage) and deployment provider remain **TBD**.
4. **No Email Dispatch via Nodemailer:** Because Nodemailer is strictly disallowed, transactional email notifications for enquiries/contacts are out of scope unless an approved alternative is explicitly selected later.
