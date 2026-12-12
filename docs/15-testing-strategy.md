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

Only mark tasks complete in the [task tracker](./18-task-tracker.md) after observing the relevant checks.
