# Miaansh Aviation Admin

This dashboard is the single-admin CMS for pages, sections, banners, services, media, gallery, blogs, testimonials, FAQs, enquiries, contacts, newsletter subscribers and website settings.

## Run locally

1. Run `npm ci` and create `.env` from `.env.example`.
2. Point `VITE_API_BASE_URL` at the Express API, including `/api/v1`. Use the same hostname as the backend's configured `ADMIN_URL`. The development defaults are `http://localhost:5000/api/v1` and `http://localhost:5174`.
3. Start the [server](../server/README.md), run `npm run dev`, and open [Admin Login](http://localhost:5174/login).

Run `npm run build` for the production build and `npm run preview` to serve it locally. The app currently has no standalone lint script.

## Code and workflows

- [Routes](./src/routes/AppRoutes.jsx) load matched feature screens on demand inside the authenticated or sign-in layout.
- [Auth provider](./src/features/auth/providers/AuthProvider.jsx) restores the admin session. [Axios](./src/api/axiosInstance.js) sends cookies and coordinates token refresh.
- [Feature folders](./src/features/) own their pages, forms, API calls, and validation schemas. [Shared components](./src/shared/components/) provide loading, error, media, and table UI.
- **Pages** controls section order, visibility, SEO, and page banners. **Banners** manages independent placements, including scheduled homepage hero slides. **Media Library** manages assets used by both.
- Publish or activate content using the relevant module's controls. For pages, also check section visibility. Settings and the enabled header and footer links apply to the public site.

Open [Enquiries](http://localhost:5174/enquiries) for both charter and Contact Us submissions. Use [Media Library](http://localhost:5174/media) to archive unused assets. The API protects images referenced by drafts and published records.

See the [admin route guide](../docs/10-admin-dashboard.md), [CMS workflow](../docs/09-cms-architecture.md) and [authentication guide](../docs/08-authentication-rbac.md).
