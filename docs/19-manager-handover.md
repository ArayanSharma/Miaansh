# 19. Miaansh Aviation manager handover

**17 December 2026 · Development review · Branch `main`**

The public website, single-admin dashboard and API can be demonstrated with the development content. Four services and three articles are published there. Seven service drafts, business details and legal copy still require approval. The [acceptance tracker](18-task-tracker.md) records 33 verified items out of 48. This handover does not authorize a production release.

## How the system works

| Application | Responsibility | Local address |
| --- | --- | --- |
| Client | React, Vite, Tailwind, responsive CMS layouts, gallery, blog, service pages and customer forms | [Website](http://localhost:5173) |
| Admin | React, shadcn/ui, React Hook Form, Zod, Tiptap, publishing, media and customer follow-up | [Login](http://localhost:5174/login) |
| Server | Node, Express, Zod, Mongoose, cookie-based JWT sessions and Cloudinary | [Health](http://localhost:5000/api/v1/health) |

The browser apps use Axios and React Router. Express checks credentials and input before writing MongoDB records. Public APIs filter visibility and resolve image references. Published services and articles use one template each. New records need no new React routes.

## Running a development copy

1. Use Node 22.13 or later compatible with the lockfiles, npm, a dedicated development MongoDB database and development Cloudinary credentials. The verification machine ran Node 26.14.0. Use a replica set for transaction-based gallery bulk creation.
2. Run `npm ci` separately in `server/`, `client/` and `admin/`. Copy each `.env.example` to `.env` only if the local file is absent. Keep secrets outside Git.
3. Set server `NODE_ENV=development`, `PORT=5000`, `MONGODB_URI`, `CLIENT_URL=http://localhost:5173` and `ADMIN_URL=http://localhost:5174`. Generate different random `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` values of at least 32 characters each. Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` and a dedicated `CLOUDINARY_FOLDER`.
4. Both browser apps use `VITE_API_BASE_URL=http://localhost:5000/api/v1` and `VITE_APP_NAME`. Set client `VITE_SITE_URL=http://localhost:5173` and keep `VITE_ALLOW_INDEXING=false`. Use the same hostname throughout. Vite variables are public.
5. **Fresh database only.** Set private server values for `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` (at least 12 characters and at most 72 UTF-8 bytes). Run the following from `server/`. Use the existing account and content when connecting to an established database.

```sh
npm run seed:admin
npm run seed:settings
npm run seed:pages
npm run seed:sections
npm run seed:services
npm run seed:blog-categories
npm run seed:gallery-categories
```

6. Run `npm run dev` in three terminals, one per app, starting with the API. Check health, sign in and confirm Settings. Seeds create starting records. Approved images, articles, page publication and featured selections live in the database and are absent from a fresh checkout. Verify the [enquiry retry index](06-database-design.md#9-enquiries-collection) on existing databases.

## Editorial and support workflow

- **Pages → Edit or Sections** controls metadata, banner, navigation, order and visibility. **Banners** manages scheduled slides. Check the [admin guide](10-admin-dashboard.md) for exact paths.
- **Services** manages content and featured status. Assign FAQs, verify actual capabilities and image rights, then publish approved records. Reload the menu, footer, detail page and charter selection.
- **Blogs** manages articles, Tiptap blocks and featured status. **Pages → Blogs → Sections** manages recommendations and newsletter presentation. With three published articles, a detail page has at most two other articles.
- **Gallery** uses active categories and Media IDs. Replacement updates all uses. Archive checks include drafts and preserve the Cloudinary asset. Archiving does not reclaim storage.
- **Enquiries** receives both Contact Us and charter submissions. Use the returned reference to track notes and status. **Contacts** stores separate general messages. **Newsletters** records consent, supports filtered export and preserves opt-outs. No email delivery is configured.
- **Website Settings** controls contact information, map, social destinations, SEO and legal text. Missing documents stay unavailable and excluded from indexing. Add only approved copy.

## Service register

All eleven records use `/services/:slug` and have SEO titles and descriptions. Each has three highlights, six benefits, three options, four process steps and FAQ references. The four published records are featured in development. Each draft returned 404 publicly and stayed out of navigation. Its published layout was tested only on an isolated copy.

| Slug | Development state and navigation | SEO and route test | Content decision |
| --- | --- | --- | --- |
| helicopter-charter | Published, linked | Set, passed | Existing content retained |
| wedding-helicopter | Published, linked | Set, passed | Existing content retained |
| election-helicopter | Published, linked | Set, passed | Existing content retained |
| private-charters | Published, linked | Set, passed | Existing content retained |
| corporate-wedding | Draft, hidden | Set, copy passed | Approve combined event copy and images |
| big-aircraft-charter | Draft, hidden | Set, copy passed | Approve offering and provide suitable large-aircraft imagery |
| vvip-charters | Draft, hidden | Set, copy passed | Approve service claims and images |
| helicopter-flower-dropping | Draft, hidden | Set, copy passed | Approve arrangements and images |
| helicopter-joy-rides | Draft, hidden | Set, copy passed | Approve experience description and images |
| aerial-surveys | Draft, hidden | Set, copy passed | Approve operational scope and images |
| other-aviation-services | Draft, hidden | Set, copy passed | Confirm covered activities and images |

## API and verification

Under `/api/v1`, read `pages`, `services`, `blogs`, `gallery`, `settings` and [sitemap.xml](http://localhost:5000/api/v1/sitemap.xml). Forms post to `enquiries` and `newsletters/subscribe`. Session endpoints use `auth`. Private resources use `admin` with cookie and origin checks. See the [API guide](07-api-documentation.md) and [test procedure](15-testing-strategy.md).

| Check | Observed result |
| --- | --- |
| All three lint commands, client and admin production builds | Passed. After route splitting, public and admin entry bundles measured approximately 427 and 387 kB minified, respectively |
| Server `npm test` | 43 passed, zero failed, including malformed input, literal search and spreadsheet export checks |
| Isolated HTTP exercise | 109 checks across 16 workflow groups passed, including publication, authentication, consent, duplicate retries, history and media safeguards |
| Headless Chrome | 144 public, 171 admin and 63 additional draft-copy width checks passed without document overflow across nine widths from 320 to 1920 px |
| Browser interactions | Menu, service preselection, both forms, gallery pagination, retry and keyboard navigation, blog filtering, carousel, pagination, article editing and newsletter intake exercised |
| Search visibility | One H1, canonical and Twitter title checked across 16 public routes. Global no-index tested on and off against a browser page and all three XML feeds |
| Dependencies | Full npm audits reported zero advisories across all three lockfiles at review time |

A follow-up Chrome check against built assets used simulated HTTP responses for 14 public routes at three widths, custom slug redirects, protected login, settings save and discard, editor loading and logout. The public and admin entry bundle measurements exclude lazy chunks. The separate earlier HTTP and browser checks used a disposable local database, test account and temporary scripts. Only the repository tests run under `npm test`. Repeated browser sweeps reached the API rate limit. A fresh isolated run passed with only the expected missing-page 404. Test services and fixtures were removed. No production writes were performed.

## Code review follow-up

- Admin and server now have independent ESLint commands. The dashboard reuses the login profile and settings update responses. Its authenticated layout loads after session verification. A local counter keeps notifications available when the browser lacks secure UUID support.
- Public custom slugs use the page key returned by the CMS. Page templates share routing logic and the public layout can recover from a failed page bundle. The entry bundles previously measured about 507 kB for the client and 514 kB for admin.
- Server modules share literal search escaping and CSV cell handling. Auth and admin responses prevent caching, and malformed JSON responses omit input fragments.
- The review retained unused scaffold candidates because automatic approval review declined bulk deletion based on static reachability. Confirm ownership and indirect usage before retiring specific files. The previous audit report is historical.
- Use `git diff --name-status 8fbd0eb HEAD` to inspect the changes since the previous handover. No API contract, database schema or CMS content was changed in this follow-up.

## Decisions before release

- Confirm phone, email, address, hours, map, WhatsApp and account ownership. Facebook, Instagram and LinkedIn responded successfully, which cannot establish ownership. Supply approved Privacy Policy and Terms. Keep Contact Us out of production pending approval.
- Complete manager design review and physical-device, contrast and assistive-technology checks. The automated widths measure overflow, not visual equivalence. The service editor has a fixed section sequence. Authenticated draft preview and reordering remain outside the approved extension.
- Real media reads were reviewed. Upload and replacement used a simulated Cloudinary provider in isolation. Verify actual provider writes in an authorized test folder. Browser-rendered metadata can be missed by crawlers that skip JavaScript. See [indexing controls](11-client-website.md#search-visibility).
- Back up MongoDB and preserve media IDs together. Check dependency advisories and the retry index, retest publication and forms after changes, and investigate bundle size before adding more libraries.

Google Analytics, Search Console, Business Profile, domain registration, hosting, DNS, SSL and live deployment were intentionally excluded. No remote push was made.
