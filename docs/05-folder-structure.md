# 05. Repository map

Each application has its own package manifest, lockfile, environment example and start script. Install dependencies separately. See the [root README](../README.md).

| Directory | Where to start |
| --- | --- |
| [client/src/routes](../client/src/routes/) | Public route matching, aliases, dynamic detail routes and the charter redirect |
| [client/src/layouts](../client/src/layouts/) | Shared page paths, published service directory, header, mobile menu and footer |
| [client/src/features](../client/src/features/) | Page composition, feature APIs, hooks, forms and components. Start in `cms` for section dispatch, `enquiries` for the charter form and `contact` for Contact Us |
| [client/src/shared](../client/src/shared/) | SEO, layout primitives, reusable hooks and route constants |
| [admin/src/routes](../admin/src/routes/) | Dashboard route registration and access guards |
| [admin/src/features](../admin/src/features/) | Auth provider, CMS editors, media picker, settings, subscriber and request management |
| [admin/src/shared](../admin/src/shared/) | Common controls, utilities and route constants |
| [server/src/routes](../server/src/routes/) | Public and admin routers and combined XML sitemap |
| [server/src/modules](../server/src/modules/) | Feature routes, validation, controllers, services, models and structured section schemas |
| [server/src/common](../server/src/common/) | Middleware, validation helpers, error handling and shared utilities |
| [server/src/config](../server/src/config/) | Startup configuration, database and media provider |
| [server/src/seeds](../server/src/seeds/) | Initial records for a fresh development database |
| [server/tests](../server/tests/) | Node tests for models, business rules and HTTP behaviour |

The route registries define active features. Some early scaffold directories remain unused. Add new services and articles as CMS records. A new kind of structured content may require a server validator, an admin editor and a client renderer.
