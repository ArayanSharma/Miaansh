# Miaansh Aviation

Miaansh Aviation is a CMS-managed aviation services website. Visitors browse aviation services and submit charter enquiries. The single-admin CMS manages content, branded media, customer enquiries, contact records, and website settings.

| App | Responsibilities | Local URL |
| --- | --- | --- |
| [client/](./client/README.md) | React and Vite public site, CMS sections, page metadata, and charter form | http://localhost:5173 |
| [admin/](./admin/README.md) | React and Vite dashboard and editorial workflows | http://localhost:5174 |
| [server/](./server/README.md) | Express REST API, MongoDB via Mongoose, HTTP-only JWT sessions, and Cloudinary media | http://localhost:5000/api/v1 |

The frontends use Tailwind CSS, shadcn/ui, Lucide, React Router, Axios, and React Hook Form. Zod validates forms and API inputs. Each application has its own dependencies and lockfile.

Start with the [manager handover](./docs/19-manager-handover.md) for the current development status, release dependencies and verification results. Contact Us and charter requests share Enquiries. General Contacts and newsletter subscriptions have separate records.

## Local setup

1. Use Node.js 22.13 or a newer version supported by the lockfiles, npm, a local or dedicated development MongoDB database, and Cloudinary credentials for development.
2. Run `npm ci` from each of `server/`, `admin/`, and `client/`.
3. Copy each app's `.env.example` to `.env`. On PowerShell, use `Copy-Item .env.example .env` in each app directory when a local file has yet to be created. Fill in the server database URL, independent JWT secrets, and Cloudinary credentials. Frontend variables are exposed to browsers, so keep secrets in the server environment.
4. For a new development database, set the initial administrator details and use the bootstrap commands in the [server README](./server/README.md). To work with an existing development database, use its current CMS records.
5. In three terminals, run `npm run dev` from `server/`, `admin/`, and `client/`. Open the [admin login](http://localhost:5174/login) and [public site](http://localhost:5173). [API health](http://localhost:5000/api/v1/health) reports whether MongoDB is connected.

| Command | Directory | Purpose |
| --- | --- | --- |
| `npm run lint` | `client/` | Public site ESLint |
| `npm run build` | `client/`, `admin/` | Production assets in each app's `dist/` |
| `npm run preview` | `client/`, `admin/` | Serve the build locally |
| `npm test` | `server/` | Node tests for CMS schemas and the HTTP boundary |
| `npm start` | `server/` | Start the Express process |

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

## Technical references

- [Architecture](./docs/04-system-architecture.md) and [folder structure](./docs/05-folder-structure.md)
- [API reference](./docs/07-api-documentation.md), [database design](./docs/06-database-design.md), and [single-admin authentication](./docs/08-authentication-rbac.md)
- [CMS workflow](./docs/09-cms-architecture.md), [testing](./docs/15-testing-strategy.md), and [deployment](./docs/16-deployment-guide.md)
- [Audit and refactoring report](./docs/refactoring-report.md) for the historical baseline
