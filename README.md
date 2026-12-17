# Miaansh Aviation

Miaansh Aviation is a CMS-managed aviation services website. Visitors browse aviation services and submit charter enquiries. The single-admin CMS manages content, branded media, customer enquiries, contact records, and website settings.

| App | Responsibilities | Local URL |
| --- | --- | --- |
| [client/](./client/README.md) | React and Vite public site, CMS sections, page metadata, and charter form | http://localhost:5173 |
| [admin/](./admin/README.md) | React and Vite dashboard and editorial workflows | http://localhost:5174 |
| [server/](./server/README.md) | Express REST API, MongoDB via Mongoose, HTTP-only JWT sessions, and local media | http://localhost:5000/api/v1 |

The frontends use Tailwind CSS, shadcn/ui, Lucide, React Router, Axios, and React Hook Form. Zod validates forms and API inputs. Each application has its own dependencies and lockfile.

Start with the [manager handover](./docs/19-manager-handover.md) for the current development status, release dependencies and verification results. Contact Us and charter requests share Enquiries. General Contacts and newsletter subscriptions have separate records.

## Local setup

1. Use Node.js 22.13 or a newer version supported by the lockfiles, npm, a dedicated development MongoDB replica set and a writable uploads directory.
2. Run `npm ci` from each of `server/`, `admin/`, and `client/`.
3. Copy each app's `.env.example` to `.env`. On PowerShell, use `Copy-Item .env.example .env` in each app directory when a local file has yet to be created. Fill in the server database URL, independent JWT secrets, and public API origin. Frontend variables are exposed to browsers, so keep secrets in the server environment.
4. For a new development database, set the initial administrator details and use the bootstrap commands in the [server README](./server/README.md). To work with an existing development database, use its current CMS records.
5. In three terminals, run `npm run dev` from `server/`, `admin/`, and `client/`. Open the [admin login](http://localhost:5174/login) and [public site](http://localhost:5173). [API health](http://localhost:5000/api/v1/health) reports whether MongoDB is connected.

| Command | Directory | Purpose |
| --- | --- | --- |
| `npm run lint` | Each app | ESLint for the public client, admin dashboard and server |
| `npm run build` | `client/`, `admin/` | Production assets in each app's `dist/` |
| `npm run preview` | `client/`, `admin/` | Serve the build locally |
| `npm test` | `server/` | Node tests for CMS schemas and the HTTP boundary |
| `npm start` | `server/` | Start the Express process |

## Architecture and API integration

The browser apps use JavaScript, React Router, Axios, Hooks and Context. Admin uses Tiptap for rich articles. Public routes load page templates on demand. Express validates requests, applies publication and access rules, then reads or writes MongoDB through Mongoose. Multer stages uploads on disk. Back up the [media volume](./docs/local-media.md) alongside MongoDB. The CMS stores stable Media IDs so replacement can update multiple placements.

| Directory | Responsibility |
| --- | --- |
| `client/src/features` | CMS pages, service and article templates, gallery filters, travel forms and newsletter subscription |
| `admin/src/features` | Session management, editing, customer follow-up, subscribers and website settings |
| `client/src/shared`, `admin/src/shared` | App-specific reusable UI, hooks and utilities |
| `server/src/routes`, `server/src/modules` | API registration, validation, controllers, business rules and models |
| `server/src/common`, `server/tests` | Shared middleware and utilities, unit tests and HTTP integration tests |

Both browser apps use `VITE_API_BASE_URL=http://localhost:5000/api/v1` and `VITE_APP_NAME`. Set the client's `VITE_SITE_URL=http://localhost:5173` and leave `VITE_ALLOW_INDEXING=false` for local and staging builds. Server `CLIENT_URL` and `ADMIN_URL` must match the browser origins. See the [environment and database checklist](docs/19-manager-handover.md#running-a-development-copy) for the full list.

Under `/api/v1`, published content comes from `pages`, `services`, `blogs`, `gallery`, `banners`, `faqs`, `testimonials` and `settings`. Both travel forms post to `enquiries`. General messages use `contacts`. Newsletter consent goes to `newsletters/subscribe`. The admin Axios instance sends HTTP-only session cookies and coordinates refresh requests. Use `auth` for sessions and `admin` for protected resource operations. See the [module guide](docs/10-admin-dashboard.md).

## Where to make a change

| Task | Entry point |
| --- | --- |
| Modify the homepage layout | [HomePage and homepage components](./client/src/features/home/) |
| Edit published homepage, About, or Services copy | Admin **Pages** → choose a page → **Sections** or **Edit Page** for its banner and SEO fields |
| Add an aviation service | Admin **Services** → **Add Service**. Service editor and API code are in [admin services](./admin/src/features/services/) and [server services](./server/src/modules/services/) |
| Add or update a CMS section type | [Section registry](./client/src/features/cms/sectionRegistry.js), [admin section editors](./admin/src/features/sections/), and [server section schemas](./server/src/modules/sections/schemas/) |
| Change an endpoint or database model | [Server modules](./server/src/modules/). Start with the module's routes, then its validator, controller, service, and model |
| Change form validation | The admin feature's `schemas/` and the matching server feature's validator |
| Reuse an interface element | Check the relevant app's `shared/components/` and `components/ui/` |
| Debug authentication | [Admin auth provider](./admin/src/features/auth/providers/AuthProvider.jsx), [Axios interceptor](./admin/src/api/axiosInstance.js), and [server auth module](./server/src/modules/auth/) |
| Change enquiry management | [Admin enquiries](./admin/src/features/enquiries/) and [server enquiries](./server/src/modules/enquiries/) |
| Update site branding, contact links, and defaults | Admin **Website Settings** and the [settings API](./server/src/modules/settings/) |

## Build and release

Run lint in all three apps, then the server tests and both frontend builds. Build with the intended public environment variables because Vite embeds them in the static bundles. The release artifacts are `admin/dist/` and `client/dist/`. Each requires an SPA fallback to its own `index.html` for deep links. The API runs separately with `NODE_ENV=production`, `npm ci --omit=dev` and `npm start` in `server/`. Check health, protected access and public routes before sign-off. See the [deployment guide](docs/16-deployment-guide.md) for operational checks.

## Troubleshooting and limits

| Symptom | First checks |
| --- | --- |
| Sign-in or refresh fails | Use consistent hostnames, confirm the admin origin and check browser cookie settings. Avoid mixing localhost and 127.0.0.1 |
| A page or photo is missing | Verify page publication, section visibility, active categories, image references and the actual CMS slug |
| A request returns 429 | Respect the retry interval. Repeated broad browser sweeps can exhaust the API request limit |
| A saved CMS change is missing | Reload the public route, inspect its JSON response and confirm both apps point to the same API |
| An image cannot be archived | Remove references from all records, including drafts. Archival preserves the original asset |

Metadata is applied after JavaScript runs. Some crawlers may miss it. Newsletter storage has no delivery service. Service publication and legal content depend on business approval. The [acceptance tracker](docs/18-task-tracker.md) records outstanding reviews.

## Contributing

1. Review Git status and isolate your changes. Use the existing feature folder and shared controls. Keep API and database changes backward compatible or agree on a migration first.
2. Validate input in Express even when the form also validates it. Keep secrets, personal data and local exports out of Git. Use disposable data for write tests.
3. Add regression coverage, run the checks above and inspect `git diff --check`. Review loading, error, empty, keyboard and mobile states for UI changes. Update the relevant guide and commit focused changes with their lockfiles.

## Technical references

- [Architecture](./docs/04-system-architecture.md) and [folder structure](./docs/05-folder-structure.md)
- [API reference](./docs/07-api-documentation.md), [database design](./docs/06-database-design.md), and [single-admin authentication](./docs/08-authentication-rbac.md)
- [CMS workflow](./docs/09-cms-architecture.md), [testing](./docs/15-testing-strategy.md), and [deployment](./docs/16-deployment-guide.md)
- [Audit and refactoring report](./docs/refactoring-report.md) for the historical baseline
