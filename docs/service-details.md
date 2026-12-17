# Service details

One React route, `/services/:slug`, renders every published service. The header and listing use the same slug. The detail component cancels obsolete requests, handles missing records as 404s and offers a retry for other failures.

## Editing

1. Open **Services → Edit** in the admin dashboard. Set the title, slug, short description and thumbnail. Existing publication controls still apply.
2. Choose a hero and optional mobile image, then configure the buttons. Breadcrumbs follow the public routes. A hidden hero keeps the service title.
3. Set the overview label, text and photos. Key Highlights appear inside a visible overview. Enable each group and add items. Use the arrows to order items or clear **Show item** to hide one.
4. Configure Benefits, Service Options and How It Works. Options accept internal paths such as `/request-charter` or HTTPS destinations. Use the current service path to link another service and review that link when changing slugs. Steps are numbered after filtering.
5. Applications, Gallery and Related Services are optional. CTA accepts a separate mobile background.
6. In **FAQs**, set the heading, introduction, visibility, first-answer state and whether to include general questions. Follow **Manage and assign FAQs** and choose the service, status and order for each question.
7. Review SEO and save. Changes to published records may appear immediately. Drafts remain private. Section order is fixed and there is no draft preview.

## Data and rendering

The existing authenticated service create and update routes validate optional `highlights`, `options` and `process` groups with up to 20 items each. They reuse feature items with an allowlisted icon, Media ID, title, description and visibility. Options also use `href` and `linkLabel`. Additional fields include `overview.label`, `cta.mobileImage` and `faqSettings`. Images participate in existing reference checks. No backfill or additional collection is required.

- `GET /api/v1/services/:slug` returns published content, populated Media and published related services. Hidden groups and items are filtered before rendering.
- `GET /api/v1/faqs?serviceSlug=private-charters&includeGeneral=false&limit=50` returns ordered active questions. Empty results hide the accordion.
- `GET /api/v1/services/sitemap.xml` lists published, indexable services. Client-side SEO sets canonical and social metadata and renders Service and BreadcrumbList JSON-LD. Development robots rules still disallow crawling. Check production origins and crawler policy before launch.

## Verification

Run client lint and build, admin build and server tests. Check Private Charters at 320, 375, 390, 640, 768, 1024, 1280 and 1440 pixels. Check the stacked mobile layout, process lines, CTA targets and keyboard accordion operation. Repeat with reduced motion to disable one-time entrance effects. Test a missing slug and a draft. In development, edit a test record, hide one step, save and check numbering, media, FAQ scope and SEO after reload.
