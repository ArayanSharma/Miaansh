# 02. Development requirements

## Public website

- Render the approved layouts from published content. Respect page navigation, section order, section visibility and category status.
- Use a single service template and a single article template. Keep private drafts out of public responses, menus and sitemaps.
- Provide accessible menus, responsive images, keyboard gallery controls, paginated articles, search and category selection. Related articles exclude the current slug.
- Send both travel forms to Enquiries with explicit consent. Keep general contact messages and newsletter subscriptions separate.
- Expose approved contact details and legal documents through Settings. Preserve honest missing-content states.
- Generate metadata in the browser and sitemap XML on the server. Restrict indexing by default.

## Administration

- Use one administrator and cookie-backed sessions. Keep account setup private.
- Manage pages, sections, banners, services, gallery, blogs, categories, FAQs, testimonials, settings and media. Support featured selection and publication in the appropriate editors.
- Track customer requests through status changes, internal notes, history and exports. Respect subscriber consent and opt-outs. Email delivery is outside the agreed scope.
- Keep Media references stable on replacement. Prevent archival while published or draft records still reference an image.

## Acceptance

Use the [testing procedure](15-testing-strategy.md) with isolated data. Business approval is required for claims, imagery, contact destinations and legal content. The [acceptance tracker](18-task-tracker.md) separates these dependencies from development results.
