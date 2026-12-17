# Miaansh Aviation API

The Express API serves public content and handles customer enquiries. It protects CMS mutations and admin data with a primary administrator account, JWT cookies, active sessions, and origin checks. Mongoose stores content in MongoDB and Express serves [local media](../docs/local-media.md).

## Local setup

1. Run `npm ci`. Create `.env` from `.env.example`.
2. Set `MONGODB_URI` to a dedicated development database. Configure distinct JWT access and refresh secrets of at least 32 characters, `CLIENT_URL`, `ADMIN_URL`, a writable `UPLOAD_DIR` and the API's `PUBLIC_API_ORIGIN`. Keep local app and API hostnames consistent so strict same-site cookies work.
3. For a new development database, set `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`. Run `npm run seed:admin`, `npm run seed:settings`, `npm run seed:pages` and `npm run seed:sections` in order. For initial service and category records run `npm run seed:services`, `npm run seed:blog-categories` and `npm run seed:gallery-categories`. Use the CMS to review and publish content.
4. Run `npm run dev` (Node watch mode) and check [API health](http://localhost:5000/api/v1/health). Run `npm start` for the normal server process.

Check the [database notes](../docs/06-database-design.md) for the enquiry retry index. Run `npm run lint` for source and test files. Use `npm test` for the CMS schema tests and isolated HTTP integration tests. Test HTTP requests use a loopback listener and fixture model methods and use temporary local storage without connecting to MongoDB.

## Code map

- [app.js](./src/app.js) configures middleware and mounts the API. [server.js](./src/server.js) owns database connection, listening, and shutdown.
- [Routes](./src/routes/) dispatch public, admin, and authentication requests. Within [modules](./src/modules/), routes validate input and call controllers, services enforce business rules, and models define persistence.
- [Shared middleware](./src/common/middlewares/) handles authentication, CSRF, validation, upload checks, and API errors.
- [Media](./src/modules/media/) owns upload validation and media references. Sections and collection records usually store media IDs so the public API can resolve current asset details.
- [Auth](./src/modules/auth/) owns login, refresh rotation, logout, and password changes. See the [auth guide](../docs/08-authentication-rbac.md) for the session lifecycle.

Use the [API reference](../docs/07-api-documentation.md) for routes and response conventions and the [deployment guide](../docs/16-deployment-guide.md) for production configuration.
