# Miaansh Aviation Public Site

The React and Vite client displays published content from the CMS and accepts charter enquiries. Pages include Home, About, Services, Gallery, Blogs, Contact and legal documents. Services and articles each have a shared detail template.

## Run locally

1. Run `npm ci` and create `.env` from `.env.example`.
2. Set `VITE_API_BASE_URL` to the API base URL, including `/api/v1`. Set `VITE_SITE_URL` to the public site's origin for canonical links. Leave `VITE_ALLOW_INDEXING=false` during development.
3. Start the [server](../server/README.md), run `npm run dev`, and open [the site](http://localhost:5173).

Run `npm run lint` for ESLint, `npm run build` for the production bundle, and `npm run preview` to serve the bundle locally. The production web server must serve `index.html` for direct browser navigation to React routes.

## Code and content

- [AppRoutes](./src/routes/AppRoutes.jsx) handles public routing, CMS aliases, and the charter link. [MainLayout](./src/layouts/MainLayout.jsx) owns shared navigation, header, and footer.
- [Pages and section dispatch](./src/features/cms/) render visible CMS sections. Feature-specific components live under [features](./src/features/).
- [Axios](./src/api/axiosInstance.js) handles HTTP requests. [usePublicResource](./src/shared/hooks/usePublicResource.js) handles simple resource loading, cancellation, and retry.
- [SEO](./src/shared/components/SEO.jsx) reads page metadata, with site defaults supplied by CMS settings. Verify published records and section visibility in [Admin](../admin/README.md) when content is missing.

See the [client architecture notes](../docs/11-client-website.md) and [acceptance tracker](../docs/18-task-tracker.md) for verification status and open items.
