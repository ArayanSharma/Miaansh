# 09. CMS Architecture

This document explains how Miaansh Aviation enables non-technical administrators to manage website pages, structured sections, banners, and global content without deploying frontend code changes—while strictly preserving the approved Figma layout.

---

## 1. Structured content

- **No unrestricted drag-and-drop builder:** Administrators cannot inject arbitrary layout grids, custom CSS, or raw HTML blocks.
- **Schema-driven sections:** Every section belongs to a predefined `type` with a strict backend validation schema (`server/src/modules/sections/schemas/*.schema.js`) and matching React components on both `admin/` and `client/`.
- **Design preservation:** Visual layout, spacing, typography, and breakpoints remain locked to the React components implementing the Figma design.

---

## 2. CMS Data Hierarchy

```mermaid
flowchart TD
    Page["Page (slug: home, about-us, services, contact-us)"] --> S1["Section 1 (type: hero, order: 1, isVisible: true)"]
    Page --> S2["Section 2 (type: about, order: 2, isVisible: true)"]
    Page --> S3["Section 3 (type: features, order: 3, isVisible: false)"]
    Page --> S4["Section 4 (type: cta, order: 4, isVisible: true)"]
    S1 --> Media["Media Asset (image URL + altText)"]
```

### Editable Attributes
- **Page-level:** Page title, status (`draft` / `published`), and SEO metadata.
- **Section-level:** `heading`, `subheading`, `description`, structured `content` fields (images, bullet items, founder details, CTA label & link), `isVisible` toggle, and `order` index.
- **Global & Collection-level:** Banners, Services, Blogs, Gallery, Testimonials, FAQs, and Site Settings.

---

## 3. Section Types & Schema Mapping

The [section constants](../server/src/modules/sections/section.constants.js) define the supported types. [Defaults](../server/src/modules/sections/section.defaults.js) pair a page and section key with a type. Each type has validated content and a corresponding [admin editor](../admin/src/features/sections/). When extending a type, update its validation, media extraction, editor and public presentation together.

## 4. Public rendering

The client resolves published paths and fetches the page and visible sections. The [CMS feature](../client/src/features/cms/) and feature page components select the appropriate layout. A collection section controls presentation and selection. Services, articles and gallery entries keep their own publication or activation controls.

## 5. Editing

Open Pages, select a page, then edit its banner and metadata or open Sections. Configure fields, choose Media Library assets, save and check the public URL after reload. A hidden section stays stored. Navigation visibility is independent of publication. For published content, saved changes can become public immediately.

## 6. Pages

Default pages are seeded once with immutable `pageKey` values and the following default paths. About, Services and Gallery allow slug edits. The remaining routes are fixed.

- `home` — `/`
- `about` — `/about-us`
- `services` — `/services`
- `gallery` — `/gallery`
- `blogs` — `/blogs`
- `contact` — `/contact-us`
- `request-charter` — `/request-charter`

Page records own title, slug, banner, SEO, draft/published status, navigation visibility, order, and media references. Sections remain a separate collection associated with a page and must not be embedded in the page document.

---

## 7. Implemented Sections Module

Sections are separate documents linked to pages. Each section has a fixed `sectionKey`, immutable `type`, ordered position, visibility flag, type-specific Zod-validated content, and `mediaRefs` references.

Initial seed mappings include:

- Home: hero, about, services, features, founder, blogs, gallery, testimonials, enquiry, FAQ
- About: introduction, vision-mission, founder, strengths, CTA
- Services: introduction, listing, aviation advantages, CTA
- Gallery: introduction/listing and CTA
- Blogs: featured articles, listing, recommendations, newsletter and CTA
- Contact: introduction, enquiry form, office location, social links and CTA
- Request Charter: charter enquiry form

---

## 8. Section Defaults and Utilities

The fixed-layout seed uses `section.defaults.js` and validates every default through `sectionSchemaRegistry`. Updates merge nested objects while arrays are replaced, media references are extracted into `mediaRefs`, and public responses resolve image IDs into Media documents in batches.

Seed insertion is idempotent and preserves existing section content.

---

## 9. Implemented Banners Module

Hero slider content is modeled as independent `Banner` documents instead of being embedded in `Page` or `Section`.

- Supports single or multiple slides by placement (`home-hero`, `promotional`)
- Stores desktop image (required) and mobile image (optional fallback)
- Supports heading, subheading, description, and up to 3 CTA buttons
- Supports `active`/`inactive` state, `order`, and optional schedule window (`startDate`, `endDate`)
- Uses Media `ObjectId` references validated before create/update

Public hero slider rendering follows a guard-first approach:

1. Home page must be `published`
2. Home `hero` section must be visible
3. Banner must be `active`
4. Banner schedule (if set) must include current server time

If any guard fails, public banner API returns an empty list and frontend can fallback to hero section content.

---

## 10. Services Module — Part 1

Each aviation service is stored as a complete reusable service document with embedded banner, overview, charter applications, benefits, gallery, CTA, SEO, and related-service fields.

- Service content uses Media ObjectId references and a centralized `mediaRefs` array for reference checks.
- Draft/published state and featured status are independent from display order.
- Service seeds create initial draft records. Use the editor to complete and approve each one.
- The seed is idempotent and preserves existing service documents by matching the unique service slug.

---

## 11. Services Module — Part 2

The Services module now provides complete backend CRUD and publication lifecycle:

- Admin create always starts in `draft` status with a generated or explicit unique slug.
- Admin updates preserve the existing slug when only the title changes.
- Publishing validates required content and all referenced Media IDs.
- Published services require valid content to remain updateable.
- Featured status can be changed independently from publication status.
- Public listing returns only published services; public detail removes hidden embedded sections.
- Published services cannot be deleted, and referenced related services cannot be deleted.
- Public featured cards use `GET /api/v1/services?isFeatured=true&limit=6`.

---

## 12. Gallery Management Module

Gallery categories and gallery items are separate collections. Gallery items store Media ObjectIds and a single GalleryCategory ObjectId.

- Six default category keys are seeded immutably: aircraft, flower-dropping, aerial-surveys, helicopters, weddings, joy-rides.
- The frontend uses `All` as a local filter only; no `all` category is created.
- A Media image may be reused across categories, but cannot be duplicated within the same category.
- Inactive categories hide all their gallery items publicly until reactivated.
- Public gallery and category responses require valid active Media/category relationships.
- Bulk creation supports up to 20 items and uses an atomic MongoDB transaction.
- Gallery deletion is restricted to inactive items; Media assets remain in the Media Library.

---

## 13. Blogs Management Module

Blogs and blog categories are dynamic CMS collections separate from Pages and Sections.

- Category and blog slugs are unique and reserved route slugs are rejected.
- Rich-text HTML is sanitized server-side and content Media IDs are extracted for validation and later population.
- Reading time is calculated from sanitized plain text at 200 words per minute.
- Publishing validates excerpt, content, featured image, category visibility, and Media references.
- Deactivating a category hides associated published blogs publicly without changing their publish status.
- Public blog cards exclude full HTML content; detail APIs include sanitized content and populated Media references.
- Related blogs use category scoring plus matching-tag scoring, followed by latest publish date.

The Tiptap editor supports feature grids, image cards and numbered timelines with Media IDs. Related posts exclude the article being read. Set featured status in Blogs and choose the ordered recommendations separately under Pages → Blogs → Sections. The newsletter section controls copy, privacy text, image and visibility. Subscribers are managed separately under Newsletters.
