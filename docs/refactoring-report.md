# Miaansh Aviation audit and refactoring report

> Historical review. For the current setup and verification status, see the [root README](../README.md) and [acceptance tracker](18-task-tracker.md).

The review covered the Express API, React admin dashboard, and React public site. It examined authentication and sessions, media, pages and sections, banners, services, gallery and blog categories, testimonials, FAQs, enquiries, contacts, and settings. It also checked route registration, model and validation boundaries, hooks, form integration, dependency manifests, deployment configuration, and documentation.

The existing feature-based structure gives each module a clear entry point. Express modules own data and publication rules. The admin edits CMS records through the REST API, and the client renders published sections through the section registry. Both frontends already had centralized Axios clients, reusable loading and error components, and existing form validation. Those conventions provided the basis for the refactor.

## Prioritized findings

| Priority | Finding | Result |
| --- | --- | --- |
| Critical | No critical issue was confirmed in the source review and isolated tests. The production environment and dependency advisories were outside the verified evidence. | Review deployment configuration and dependency advisories before release. |
| High | API and process errors could log raw exception details. Media cleanup also logged raw provider messages. | Operational logs now carry limited context. The HTTP test injects a fixture error and checks both the response and the log. |
| High | CORS matched raw configured URLs while CSRF compared an origin. A trailing slash could cause credentialed admin requests to fail in a browser. | Both checks now use normalized HTTP(S) origins. Preflight and forbidden-origin behavior are covered by tests. |
| High | The admin eagerly shipped all screen code, including its rich-text editor. | Feature screens now load by route. The admin entry fell from 1,376.13 kB to 514.00 kB minified. |
| High | Some navigation destinations have constants and backend support but lack public page components, including standalone Gallery, Blogs, Contact and detail routes. | Existing routes were preserved. Audit enabled navigation links before release and scope the missing pages separately. |
| Medium | The admin fetch hook could expose the previous request's record while a new record was loading. Public retry behavior was implemented only at the Services grid level. | Admin results are now tied to the current fetcher. Same-fetcher refresh preserves the open draft. Public pages and the Services grid use the shared retry path. |
| Medium | Multi-image uploads validated file signatures twice. | Validation still finishes for the whole batch before the first upload, and verified file types are reused when persisting. |
| Medium | Whole-page section reorders use a bulk write without an all-or-nothing transaction. Concurrent edits or a partial write can affect order consistency. | The existing operation was preserved. Verify concurrency requirements and MongoDB topology before redesigning this write. |
| Medium | The deployment host, reverse proxy trust settings, and real persistence workflows have limited verification. The database config overrides DNS resolvers for SRV lookup. | Verify forwarded client IP handling, rate limiting, DNS, backups, Cloudinary integration, and HTTPS cookies on the target platform. |
| Medium | Admin has an empty ESLint configuration and no lint script. Existing whole-source diagnostics and a narrow set of automated CMS tests reduce regression visibility. | Changed admin code passed the diagnostic ESLint configuration. Focused HTTP integration tests were added. |
| Low | The static source scan found 145 empty scaffolds and no missing imports, imports targeting those empty files, or static import cycles. Several dependencies appeared unused to the scan but can be reached through tooling, CSS or transitive consumers. | Scaffolds and dependencies were preserved. Resolve references in a normal Git checkout before removing them. |
| Low | Some docs still described a planned RBAC architecture and future setup. | Active setup, auth, API conventions, and deployment notes now describe implemented behavior. The database design marks historical planning material. |

## Execution and changes

1. Established baseline builds, tests, a diagnostic admin lint run, and a static import scan. Checked Git metadata before editing.
2. Hardened server HTTP boundaries, reduced sensitive log output, and removed duplicate media validation. Kept the app's route, service, validation, and model layers intact.
3. Deferred admin feature screens behind the existing layout and auth guards. Reused loading and error UI. Simplified Axios by removing its pass-through interceptor and constrained fetch results to the current request.
4. Added public request retry and preserved CMS-driven layouts, routing, and publication behavior. Verified the built apps before recording results.
5. Updated setup documentation and added root ignore rules for local environments and generated files.

| Area | Files created or modified |
| --- | --- |
| Server runtime | `src/app.js`, `src/config/env.js`, `src/config/db.js`, `src/server.js`, `src/common/middlewares/csrf.middleware.js`, `src/common/middlewares/error.middleware.js`, `src/modules/media/media.service.js` |
| Server tests | New `tests/integration/http-boundaries.test.js` |
| Admin | `src/routes/AppRoutes.jsx`, `src/layouts/AdminLayout.jsx`, `src/layouts/AuthLayout.jsx`, new `src/layouts/components/RouteOutlet.jsx`, `src/shared/hooks/useFetch.js`, `src/api/axiosInstance.js`, `src/features/media/components/MediaUploadDialog.jsx` |
| Public client | `src/shared/hooks/usePublicResource.js`, `src/shared/components/ErrorState.jsx`, Home/About/Services page components, `src/features/services/hooks/useServices.js`, `src/features/services/components/ServicesGridSection.jsx` |
| Project docs | Root and app READMEs, architecture, database design, API, auth, security, testing, and deployment docs. Added this report and the root `.gitignore`. |

All paths in application rows are relative to the named application. No source files were moved or removed. No dependency, API route, data model, or CMS record changes were required. Public error screens now offer a retry, and admin route loading stays inside the page area.

## Verification

| Check | Observed result |
| --- | --- |
| Server tests | 15 passed, up from 8. Isolated Express tests cover CORS and CSRF, protected reads, disconnected health, production error redaction, login, secure cookies, refresh rotation, logout, password change, multipart batch upload, banner scheduling filters, customer submissions, enquiry status history, and CSV. Model calls and Cloudinary upload are stubbed. |
| Running API | Read-only smoke checks returned 200 for health, the three CMS pages, navigation, services, banners, gallery and blog categories/lists, testimonials, FAQs, and settings. The running API was already started before this refactor. The new middleware was exercised by the isolated HTTP tests. |
| Client lint and build | Both passed. The minified entry was 490.28 kB before and 490.57 kB after. |
| Admin build | Passed. The minified entry fell from 1,376.13 kB to 514.00 kB. Gzipped figures are 411.96 kB and 167.86 kB. The deferred BlogForm chunk is 431.13 kB minified. Vite still flags the entry because it exceeds 500 kB. These are build measurements. |
| Admin diagnostic lint | Changed files passed using the client ESLint rules. The full admin source diagnostic went from 12 errors and one warning to 11 errors and zero warnings. Remaining flags cover existing effect patterns, intentional status omission and control-character validation. |
| Public browser fixtures | Production Home and About smoke checks passed. Services passed pagination, CMS visibility, custom aliases, page metadata, ordered links, direct navigation, charter CTA, 404, loading, empty, grid retry and page retry. Layout passed at 320, 375, 640, 768, 1024 and 1440 px. |
| Admin browser fixtures | Production Admin fixtures passed protected deep links, login, logout, drag-and-drop upload with list refresh, and loading the lazy blog editor on demand. The About editor showed all seven managed entries and passed the founder quote and direct Banner tab checks. |

## Remaining verification

An end-to-end write run against a dedicated MongoDB database and Cloudinary folder remains open. Use the [testing checklist](./15-testing-strategy.md) for service and blog publishing, banner date activation, gallery filtering, FAQ management, enquiry and contact submissions, enquiry status changes, CSV export, and settings updates. These workflows were inspected in source and relevant public endpoints were checked for availability. The automated tests cover request boundaries and selected rules with fixtures. Real persistence and cloud storage verification remains open. Database records were left intact.

The focused changes make route loading, request state, and local setup easier to follow. Publication, database concurrency, and deployment behavior still need broader integration coverage before a production readiness decision. The current workspace has no Git metadata. Branch, working-tree diff, commit history, and commit hashes were unavailable.
