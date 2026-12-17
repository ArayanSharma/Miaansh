# 15. Testing strategy

## Automated checks

| Application | Command | Coverage |
| --- | --- | --- |
| Server | `npm test` | Node test runner, CMS schema validation, seeds, media references, and HTTP request boundaries |
| Client | `npm run lint` and `npm run build` | ESLint and production build |
| Admin | `npm run build` | Production build and route chunks |

The server HTTP tests listen on loopback and stub model calls. They exercise CORS preflight, CSRF, protected endpoints, login, refresh, logout, password change, multipart media validation, banner schedule filters, enquiry and contact intake, enquiry status history and CSV export, and production error redaction. They work with fixture credentials and run without MongoDB or Cloudinary.

Admin currently has no app-local lint command. For a diagnostic check from `admin/`, run `node ../client/node_modules/eslint/bin/eslint.js --config ../client/eslint.config.js src` after both frontends are installed. See the [audit report](./refactoring-report.md) for the baseline findings.

## Release verification

Use a dedicated development database and a separate Cloudinary folder when exercising write workflows.

- Auth and media. Sign in, verify session refresh and logout, change the test password, upload a media file, and verify the resulting asset.
- CMS. Edit and publish a page and section, create and publish a service and a blog, verify banner schedules and gallery category filters, and update an FAQ and website settings.
- Requests. Submit a charter enquiry and contact message, update the enquiry status, and check the CSV export with synthetic records.
- Public UI. Check Home, About, and Services by direct URL and through navigation. Verify publication, section order, media, metadata, and mobile overflow. Exercise empty, error, and retry states.

## Repeatable acceptance checks

1. Work in a disposable database with synthetic accounts and customer details. Confirm the database name and Cloudinary folder before any write. A dedicated replica set supports transaction-based bulk gallery creation.
2. Compare the navigation, menu, footer and sitemap with published records. Change a permitted slug and hide a page from the menu. Confirm routing still works and draft URLs fail. Toggle global no-index and inspect all three sitemap feeds and the browser robots tag.
3. Use at least nine gallery items and seven eligible blog posts. Test the final page, category changes, a failed next request and retry. Test arrow keys, Escape and focus return. Check recommendations, a single featured item, multiple featured articles and a current article with only two alternatives.
4. Follow a service CTA and verify its selected option. Submit both travel forms without passengers. Retry the same payload and submission UUID concurrently and compare the reference and stored count. Try missing consent, an invalid service and the honeypot. Verify subscriber duplicates preserve opt-outs.
5. At 320, 375, 390, 640, 768, 1024, 1280, 1440 and 1920 CSS pixels check document width, menus, forms, headings, image crops, dialogs, focus, reduced motion and readability. Verify one H1, a canonical and social tags after loading. Check private routes without cookies.
6. Use synthetic data to exercise upload, replacement, referenced image rejection and archival. Clear only test fixtures. Distinguish simulated provider responses from an actual Cloudinary write.

The API limits bursts of repeated visits from the same address. Respect the retry interval when repeating browser runs. Keep any test-only changes isolated. See [handover results](19-manager-handover.md) for executed checks and limitations.
