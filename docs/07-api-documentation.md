# 07. API Documentation

All backend endpoints are versioned under `/api/v1` and partitioned into three route groups:
- `/api/v1/auth/*` — Authentication & session endpoints
- `/api/v1/admin/*` — Protected administration & CMS management endpoints
- `/api/v1/*` — Public client website endpoints (returning **only** published and visible content)

---

## 1. Standard Response & Error Format

### Success (`ApiResponse.js`)
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Operation successful",
  "data": {
    "items": [],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 0,
      "totalPages": 0
    }
  }
}
```
This example shows a paginated list. Non-list responses return the feature payload in `data`. Some modules add next-page and previous-page flags to `data.pagination`.

### Error (`ApiError.js` + `error.middleware.js`)
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Invalid email address" }
  ]
}
```

### Standard HTTP Status Codes
| Code | Usage |
| :--- | :--- |
| `200` | Successful `GET`, `PATCH`, `PUT`, or `DELETE` |
| `201` | Resource created (`POST`) |
| `400` | Zod validation error or malformed request |
| `401` | Missing, expired, or invalid JWT / revoked session |
| `403` | Request origin rejected by CSRF protection, or an operation is forbidden |
| `404` | Resource or route not found |
| `409` | Duplicate unique field (e.g., email or slug conflict) |
| `429` | Rate limit exceeded |
| `500` | Unhandled internal server error |

---

## 2. Query Conventions (Pagination, Filtering, Sorting)

Protected list endpoints and public collections support standardized query parameters:
- List endpoints typically accept `page`, bounded `limit`, and feature-specific filters and sorting.
- Check the feature validator for its defaults and sort values. Services uses `sort` with `order`, `newest`, `oldest`, or `title`.

---

## 3. Authentication APIs (`/api/v1/auth`)

| Method | Endpoint | Access | Notes |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/login` | Public, rate-limited | Validates credentials, creates a session, and sets HTTP-only access/refresh cookies |
| `POST` | `/api/v1/auth/refresh` | Refresh cookie | Verifies and rotates the refresh-token session |
| `POST` | `/api/v1/auth/logout` | Authenticated/session | Deletes the refresh session and clears authentication cookies |
| `GET` | `/api/v1/auth/me` | Protected | Returns the current primary admin profile |
| `PATCH` | `/api/v1/auth/profile` | Protected | Updates admin name, email, and Media avatar reference |
| `PATCH` | `/api/v1/auth/change-password` | Protected, rate-limited | Changes the password, clears auth cookies, and revokes all existing sessions |

State-changing authentication and protected admin requests require the configured admin origin. With the default local configuration the header is `Origin: http://localhost:5174`. CORS uses the scheme, host, and port derived from both configured site URLs.

---

## 4. Public Website APIs (`/api/v1`)

| Method | Endpoint | Purpose | Enforcement |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/pages/:slug` | Fetch published page + ordered visible sections | `status: "published"`, sections `isVisible: true` |
| `GET` | `/api/v1/pages/navigation` | Resolve the public paths of published CMS pages | Published navigation entries |
| `GET` | `/api/v1/banners?placement=home-hero` | Active banners ordered by `order` | `status: "active"`, schedule window valid, and (for `home-hero`) home page published + hero section visible |
| `GET` | `/api/v1/services` | Published aviation services list | `status: "published"` |
| `GET` | `/api/v1/services/:slug` | Single service detail + related services | `status: "published"` |
| `GET` | `/api/v1/blogs` | Published blog posts (supports `page`, `limit`, `category`, `search`) | `status: "published"` |
| `GET` | `/api/v1/blogs/:slug` | Published blog article detail | `status: "published"` |
| `GET` | `/api/v1/blogs/categories` | Active blog categories | `status: "active"` |
| `GET` | `/api/v1/gallery` | Visible gallery items (filterable by `category`) | `status: "active"` |
| `GET` | `/api/v1/gallery/categories` | Active gallery categories | `status: "active"` |
| `GET` | `/api/v1/faqs` | Visible FAQs ordered by `order` | `status: "active"` |
| `GET` | `/api/v1/testimonials` | Visible testimonials ordered by `order` | `status: "active"` |
| `GET` | `/api/v1/settings` | Public site settings (contact info, social links, branding) | Public fields only |
| `POST` | `/api/v1/enquiries` | Submit a charter or Contact Us enquiry | Zod-validated + Rate-limited |
| `POST` | `/api/v1/contacts` | Submit a separate general message | Zod-validated + Rate-limited |

---

## 5. Protected Admin APIs (`/api/v1/admin`)

Protected admin routes require a JWT with an active session for the primary administrator. Mutations also require the configured admin origin.

| Module | Base Path | Endpoints |
| :--- | :--- | :--- |
| **Pages** | `/api/v1/admin/pages` | List, read, edit, and update publication status |
| **Sections** | `/api/v1/admin/sections` | List by page, read, edit, update visibility, and reorder |
| **Banners** | `/api/v1/admin/banners` | `GET /`, `POST /`, `GET /:id`, `PATCH /:id`, `PATCH /:id/status`, `DELETE /:id` |
| **Services** | `/api/v1/admin/services` | `GET /`, `GET /:id`, `POST /`, `PATCH /:id`, `DELETE /:id` |
| **Blogs & Categories** | `/api/v1/admin/blogs`, `/api/v1/admin/blogs/categories` | CRUD, publishing, and featured article controls |
| **Gallery & Categories** | `/api/v1/admin/gallery`, `/api/v1/admin/gallery/categories` | CRUD, bulk creation of gallery records, and status controls |
| **FAQs** | `/api/v1/admin/faqs` | CRUD, status, and featured controls |
| **Testimonials** | `/api/v1/admin/testimonials` | `GET /`, `POST /`, `PATCH /:id`, `DELETE /:id` |
| **Media Library** | `/api/v1/admin/media` | List, read, upload, batch upload, edit metadata, replace and archive |
| **Enquiries** | `/api/v1/admin/enquiries` | List, read, stats, CSV export, status, notes, read state, and archive |
| **Contacts** | `/api/v1/admin/contacts` | List, read, stats, CSV export, status, notes, read state, and archive |
| **Settings** | `/api/v1/admin/settings` | `GET /`, `GET /:group`, `PATCH /:group` |

---

## 6. Server Health APIs

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/` | Root API welcome response |
| `GET` | `/api/v1/health` | Returns API status and MongoDB connection state |

The health endpoint returns `200` while MongoDB is connected and `503` when the database is unavailable.

---

## 7. Validation & Error Handling Rules

- Every mutating endpoint (`POST`, `PUT`, `PATCH`) must run `validate.middleware(zodSchema)` before invoking its controller.
- Route `:id` parameters must be validated as valid MongoDB `ObjectId`s via `common.validator.js`.
- Unrecognized routes return `404` via `notFound.middleware.js`.
- Production `5xx` responses use the generic message `Internal server error` with an empty `errors` array. The server logs the status, method, and route pattern for request failures.

---

## 8. Media Management APIs (`/api/v1/admin/media`)

Admin media routes require authentication. Writes also require the admin origin. See [storage and limits](local-media.md).

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `POST` | `/api/v1/admin/media/upload` | Upload one image |
| `POST` | `/api/v1/admin/media/upload-multiple` | Upload up to five images |
| `GET` | `/api/v1/admin/media` | Search and paginate the media library |
| `GET` | `/api/v1/admin/media/:id` | Get media details |
| `PATCH` | `/api/v1/admin/media/:id` | Update title or alt text |
| `PATCH` | `/api/v1/admin/media/:id/replace` | Replace the stored image |
| `DELETE` | `/api/v1/admin/media/:id` | Archive unused media and remove its file. Referenced assets return 409 |
| `POST` | `/api/v1/admin/media/documents` | Upload a private PDF as `document` |
| `GET` | `/api/v1/admin/media/:id/file` | Download a private PDF |
| `PATCH` | `/api/v1/admin/media/:id/replace-document` | Replace a PDF as `document` |
| `GET` | `/uploads/:folder/:filename` | Public image only |

The default library lists images. Use `folder=documents` for PDFs. Available parameters include `page`, `limit`, `search`, `folder`, and `sort` (`newest`, `oldest`, `largest`, `smallest`).

---

## 9. Pages Management APIs

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/admin/pages` | Protected | List pages with search, status, and pagination |
| `GET` | `/api/v1/admin/pages/:id` | Protected | Get page details with banner and SEO media populated |
| `PATCH` | `/api/v1/admin/pages/:id` | Protected | Update page title, slug, description, banner, SEO, order, or navigation visibility |
| `PATCH` | `/api/v1/admin/pages/:id/status` | Protected | Publish or return a page to draft status |
| `GET` | `/api/v1/pages/navigation` | Public | Fetch published navigation pages |
| `GET` | `/api/v1/pages/:slug` | Public | Fetch one published page by slug |

Draft pages and unpublished navigation entries are excluded from public responses.

---

Admin page updates accept optional `banner.mobileImage` as a nullable Media ID and `banner.buttons` using the existing section button format. Public and admin page reads resolve `banner.mobileImage` to Media when present. The public page read includes visible page banner content and visible, ordered sections. The About banner uses `banner.subheading` for its description.

## 10. Sections Management APIs

All section mutation APIs require authentication and CSRF origin protection.

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/v1/admin/sections/page/:pageId` | List page sections with optional type and visibility filters |
| `GET` | `/api/v1/admin/sections/:id` | Get section details |
| `PATCH` | `/api/v1/admin/sections/:id` | Update section name, content, order, or visibility |
| `PATCH` | `/api/v1/admin/sections/:id/visibility` | Show or hide a section |
| `PATCH` | `/api/v1/admin/sections/page/:pageId/reorder` | Reorder sections safely within one page |
| `GET` | `/api/v1/pages/:slug/sections` | Fetch visible sections for a published page |

Section content is validated using the section type's dedicated Zod schema. Media IDs are validated and stored in `mediaRefs` for later usage checking.

---

## 11. Structured Sections APIs

Admin section routes are protected and use type-based Zod validation:

- `GET /api/v1/admin/sections/page/:pageId`
- `GET /api/v1/admin/sections/:id`
- `PATCH /api/v1/admin/sections/:id`
- `PATCH /api/v1/admin/sections/:id/visibility`
- `PATCH /api/v1/admin/sections/page/:pageId/reorder`
- `GET /api/v1/pages/:slug/sections`

`GET /api/v1/pages/:slug` also returns visible, ordered sections inside the combined public page response. Public image references are resolved to Media documents while draft and hidden sections are excluded.

The homepage uses the combined response from `GET /api/v1/pages/home`. Admin section updates accept optional `content.image` on Features and FAQ, and optional `content.featuredOnly` on FAQ. About highlights accept legacy strings and objects of the form `{ title, icon }`, where `icon` is optional and nullable. Object highlights also accept an optional `description` of up to 1,000 characters. The public section endpoints resolve Features and FAQ images to Media objects.

---

## 12. Banners Management APIs

All admin banner mutation APIs require authentication and CSRF origin protection.

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `POST` | `/api/v1/admin/banners` | Create a banner slide |
| `GET` | `/api/v1/admin/banners` | List banners with pagination/filter/sort |
| `GET` | `/api/v1/admin/banners/:id` | Get single banner |
| `PATCH` | `/api/v1/admin/banners/:id` | Update banner fields |
| `PATCH` | `/api/v1/admin/banners/:id/status` | Activate or deactivate banner |
| `DELETE` | `/api/v1/admin/banners/:id` | Delete banner document only |
| `GET` | `/api/v1/banners?placement=home-hero` | Public active banners by placement |

Admin list query parameters: `page`, `limit`, `search`, `placement`, `status`, and `sort` (`order`, `newest`, `oldest`).

Banner scheduling is runtime-filtered using current server time:
- `active + no dates` → visible
- `active + future startDate` → hidden
- `active + expired endDate` → hidden
- `inactive` → hidden

`foregroundImage` is an optional, nullable Media ID on banner create/update. Admin banner reads and public banner responses populate it as a Media object when provided. Use the exported transparent image for the hero overlay.

`DELETE /api/v1/admin/banners/:id` does not delete associated Media or stored files.

---

## 13. Services Management APIs

The complete Services module is implemented for `draft` and `published` service documents.

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `POST` | `/api/v1/admin/services` | Create a draft service |
| `GET` | `/api/v1/admin/services` | Search/filter/paginate all services |
| `GET` | `/api/v1/admin/services/:id` | Get complete admin service details |
| `PATCH` | `/api/v1/admin/services/:id` | Update title, slug, nested content, media, related services, SEO, or featured/order fields |
| `PATCH` | `/api/v1/admin/services/:id/status` | Publish or unpublish with publishing readiness validation |
| `PATCH` | `/api/v1/admin/services/:id/featured` | Toggle featured status |
| `DELETE` | `/api/v1/admin/services/:id` | Delete a draft service that is not referenced |
| `GET` | `/api/v1/services` | Public published services; supports featured/search/sort/pagination |
| `GET` | `/api/v1/services/:slug` | Public published service detail |

Admin mutations require authentication and CSRF origin protection. Public endpoints expose only published services and hide embedded sections where `isVisible` is false.

Publishing readiness requires a title, short description, thumbnail, visible banner heading/image, and visible overview description. Draft services cannot be publicly fetched. Published services cannot be deleted until unpublished, and services referenced by another service cannot be deleted.

---

## 14. Gallery Management APIs

### Admin Gallery Categories

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `POST` | `/api/v1/admin/gallery/categories` | Create category |
| `GET` | `/api/v1/admin/gallery/categories` | Search/filter/paginate categories |
| `GET` | `/api/v1/admin/gallery/categories/:id` | Get category details |
| `PATCH` | `/api/v1/admin/gallery/categories/:id` | Update category |
| `PATCH` | `/api/v1/admin/gallery/categories/:id/status` | Activate/deactivate category |
| `DELETE` | `/api/v1/admin/gallery/categories/:id` | Delete unused custom category |

Default seeded categories are protected from deletion and should be deactivated instead.

### Admin Gallery Items

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `POST` | `/api/v1/admin/gallery` | Create one gallery item |
| `POST` | `/api/v1/admin/gallery/bulk` | Create up to 20 items atomically |
| `GET` | `/api/v1/admin/gallery` | Search/filter/paginate gallery items |
| `GET` | `/api/v1/admin/gallery/:id` | Get gallery item details |
| `PATCH` | `/api/v1/admin/gallery/:id` | Update gallery item |
| `PATCH` | `/api/v1/admin/gallery/:id/status` | Activate/deactivate gallery item |
| `PATCH` | `/api/v1/admin/gallery/:id/featured` | Toggle featured status |
| `DELETE` | `/api/v1/admin/gallery/:id` | Delete an inactive gallery item |

### Public Gallery APIs

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/v1/gallery/categories` | Active categories with active image counts |
| `GET` | `/api/v1/gallery` | Active gallery images with optional category slug, featured, search, and pagination |
| `GET` | `/api/v1/gallery/:id` | One active, category-active, and media-valid gallery item |

Gallery category create/update accept an optional nullable `icon` from the category icon allowlist. `GET /api/v1/gallery/categories` returns the key when configured. The client maps it to a local Lucide icon.

Public visibility requires both gallery item status `active`, category status `active`, and an existing Media reference. The category slug `all` is reserved for frontend-only filtering behavior and is not stored as a database category.

---

## 15. Blogs Management APIs

### Admin Blog Categories

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `POST` | `/api/v1/admin/blogs/categories` | Create blog category |
| `GET` | `/api/v1/admin/blogs/categories` | List/search/paginate categories |
| `GET` | `/api/v1/admin/blogs/categories/:id` | Get category details |
| `PATCH` | `/api/v1/admin/blogs/categories/:id` | Update category |
| `PATCH` | `/api/v1/admin/blogs/categories/:id/status` | Activate/deactivate category |
| `DELETE` | `/api/v1/admin/blogs/categories/:id` | Delete unused category |

### Admin Blogs

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `POST` | `/api/v1/admin/blogs` | Create draft blog |
| `GET` | `/api/v1/admin/blogs` | Search/filter/paginate all blogs |
| `GET` | `/api/v1/admin/blogs/:id` | Get complete blog details |
| `PATCH` | `/api/v1/admin/blogs/:id` | Update blog content/media/SEO |
| `PATCH` | `/api/v1/admin/blogs/:id/status` | Publish or unpublish |
| `PATCH` | `/api/v1/admin/blogs/:id/featured` | Toggle featured status |
| `DELETE` | `/api/v1/admin/blogs/:id` | Delete draft blog |

### Public Blogs

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/v1/blogs/categories` | Active categories with published blog counts |
| `GET` | `/api/v1/blogs` | Published blogs; supports category slug, tag, search, featured, sorting, and pagination |
| `GET` | `/api/v1/blogs/:slug` | Published blog detail with SEO fallback |
| `GET` | `/api/v1/blogs/:slug/related` | Related published blogs based on category and matching tags |

Blog content is sanitized before storage. Rich-text images must use `data-media-id` Media ObjectId references. Publishing requires a title, unique slug, excerpt, plain-text content, featured image, active category, and valid Media references.

---

## 16. Testimonials Management APIs

All admin testimonial mutations require authentication and CSRF origin protection.

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `POST` | `/api/v1/admin/testimonials` | Create inactive testimonial |
| `GET` | `/api/v1/admin/testimonials` | Search/filter/paginate testimonials |
| `GET` | `/api/v1/admin/testimonials/:id` | Get testimonial details |
| `PATCH` | `/api/v1/admin/testimonials/:id` | Update testimonial fields/avatar |
| `PATCH` | `/api/v1/admin/testimonials/:id/status` | Activate/deactivate testimonial |
| `PATCH` | `/api/v1/admin/testimonials/:id/featured` | Toggle featured status |
| `DELETE` | `/api/v1/admin/testimonials/:id` | Delete inactive testimonial |
| `GET` | `/api/v1/testimonials` | Public active testimonials; supports `featuredOnly=true` and `limit` |

Testimonial create/update accept optional nullable `coverImage` independently of `avatar`. Admin and public reads return the populated cover Media object when configured.

Admin filters include `status`, `isFeatured`, `rating`, `search`, `sort`, `page`, and `limit`. Active testimonials are sorted by display `order`. Public output excludes admin audit fields. Deleting an active testimonial is blocked until it is deactivated.

---

## 17. FAQs Management APIs

All admin FAQ mutations require authentication and CSRF origin protection.

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `POST` | `/api/v1/admin/faqs` | Create FAQ |
| `GET` | `/api/v1/admin/faqs` | Search/filter/paginate FAQs |
| `GET` | `/api/v1/admin/faqs/:id` | Get FAQ details |
| `PATCH` | `/api/v1/admin/faqs/:id` | Update FAQ scope/content/status fields |
| `PATCH` | `/api/v1/admin/faqs/:id/status` | Activate/deactivate FAQ |
| `PATCH` | `/api/v1/admin/faqs/:id/featured` | Toggle featured status |
| `DELETE` | `/api/v1/admin/faqs/:id` | Delete inactive FAQ |
| `GET` | `/api/v1/faqs` | Public active general FAQs |
| `GET` | `/api/v1/faqs?serviceSlug=helicopter-charter` | Public active FAQs for a published service |
| `GET` | `/api/v1/faqs?serviceSlug=helicopter-charter&includeGeneral=true` | Service FAQs plus general FAQs |

Public service FAQ queries require a published service. General FAQs cannot reference a service, and service FAQs require a valid Service reference. Deleting an active FAQ or deleting a Service referenced by FAQ data is blocked until references are removed or the FAQ is reassigned.

---

## 18. Enquiries Management APIs

### Public Enquiry Submission

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `POST` | `/api/v1/enquiries` | Submit a charter or Contact Us enquiry with consent, Zod validation, honeypot protection, and 5 requests per 15 minutes rate limit |

Public submission returns only the enquiry reference number and submission timestamp. Service selection is accepted only when the referenced Service is published.

The Contact Us form uses `source: "contact"` and requires a service and message. Both travel forms supply an optional UUID `submissionId`. Identical retries with the same ID and validated payload return the original reference. A separate submission has its own ID.

### Protected Admin Enquiries

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/v1/admin/enquiries` | Search/filter/paginate enquiries |
| `GET` | `/api/v1/admin/enquiries/stats` | Dashboard totals, unread, archived, today, and status counts |
| `GET` | `/api/v1/admin/enquiries/export` | CSV export, maximum 5000 records |
| `GET` | `/api/v1/admin/enquiries/:id` | Full enquiry detail including notes and status history |
| `PATCH` | `/api/v1/admin/enquiries/:id/status` | Change lifecycle status and append history |
| `POST` | `/api/v1/admin/enquiries/:id/notes` | Append an admin-only internal note |
| `PATCH` | `/api/v1/admin/enquiries/:id/read` | Mark read or unread |
| `PATCH` | `/api/v1/admin/enquiries/:id/archive` | Archive converted/closed enquiries or restore records |

Admin list/export filters support search, status, Service, source, read state, archive state, date range, and sorting. Enquiry responses set `Cache-Control: no-store` and permanent deletion is not exposed.

---

## 19. Contacts Management APIs

### Public Contact Submission

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `POST` | `/api/v1/contacts` | Submit a general customer message with consent, honeypot, Zod validation, and 5 submissions per 15 minutes |

Public submission returns only the contact reference number and submission timestamp. There is no public contact-message listing endpoint.

### Protected Admin Contacts

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/v1/admin/contacts` | Search/filter/paginate contacts |
| `GET` | `/api/v1/admin/contacts/stats` | Dashboard totals, unread, archived, today, and status counts |
| `GET` | `/api/v1/admin/contacts/export` | CSV export, maximum 5000 records |
| `GET` | `/api/v1/admin/contacts/:id` | Full contact detail including notes and status history |
| `PATCH` | `/api/v1/admin/contacts/:id/status` | Change status and append history |
| `POST` | `/api/v1/admin/contacts/:id/notes` | Append an admin-only internal note |
| `PATCH` | `/api/v1/admin/contacts/:id/read` | Mark read or unread |
| `PATCH` | `/api/v1/admin/contacts/:id/archive` | Archive closed contacts or restore records |

Admin filters support search, status, source, read state, archive state, date range, and sorting. Only closed contacts may be archived, and changing responded status does not send email.

---

## 20. Website Settings APIs

All admin Settings mutation APIs require authentication and CSRF origin protection.

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/v1/admin/settings` | Get complete singleton settings document |
| `GET` | `/api/v1/admin/settings/:group` | Get one settings group |
| `PATCH` | `/api/v1/admin/settings/:group` | Partially update one settings group |
| `GET` | `/api/v1/settings` | Public website settings and active footer/announcement configuration |
| `GET` | `/api/v1/settings/legal` | Public plain-text legal content |

Supported groups: `general`, `branding`, `contact`, `office`, `social`, `header`, `footer`, `seo`, `legal`, `configuration`.

Settings updates use revision-based optimistic concurrency and existing Media reference validation. Public settings exclude hidden footer links and hidden announcements. Maintenance mode is stored but no public maintenance guard is active until frontend enforcement is implemented.

## 21. Navigation, indexing and subscriptions

| Method | Route | Behaviour |
| --- | --- | --- |
| GET | `/api/v1/pages/navigation?includeHidden=true` | Published paths with navigation flags, including menu-hidden pages for routing |
| GET | `/api/v1/sitemap.xml` | XML with published indexable pages, service and article routes and configured legal documents |
| POST | `/api/v1/newsletters/subscribe` | Consent and email validation, five requests per 15 minutes, generic acceptance for duplicates, preserves opt-outs |
| GET | `/api/v1/admin/newsletters` | Protected subscriber search and status filters |
| GET | `/api/v1/admin/newsletters/export` | Protected CSV export |
| PATCH | `/api/v1/admin/newsletters/:id/status` | Record an opt-out |

Newsletter storage does not send email.
