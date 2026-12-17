# 11. Public website

| Default route | Behaviour |
| --- | --- |
| `/` | Home sections, banner slides, featured content and charter form |
| `/about-us`, `/services`, `/gallery` | CMS pages with editable slugs. Gallery loads eight images per request, with filters, a keyboard lightbox and Load More |
| `/services/:slug` | One published service, its configured sections, FAQs and links to the charter form |
| `/blogs` | Featured articles, server search, filters, six articles per page, selected recommendations and visible CMS sections |
| `/blogs/:slug` | One published article, structured body, sharing and up to three other eligible articles. Two eligible results use two columns on desktop |
| `/contact-us` | Office and social information from Settings, service enquiry, map and CTAs |
| `/request-charter?service=slug` | Redirects to the home enquiry anchor, forwarding the optional service selection |
| `/privacy-policy`, `/terms-and-conditions` | Legal settings. Missing text produces a no-index page with an unavailable state or configured privacy link |
| Unmatched | Client-side 404 view with no-index metadata |

The layout shares a published service directory with navigation and service selection. Navigation also fetches published page paths including hidden links so the client can resolve custom slugs independently of menu visibility. The CMS navigation flag controls which page links appear in menus.

Contact Us and the charter form post to `/api/v1/enquiries`. The Contacts API is a separate general-message workflow. Newsletter consent and opt-outs use their own collection. A successful submission confirms storage or acceptance only.

## Search visibility

React applies SEO tags after data loads. Crawlers that skip JavaScript may see generic HTML or incomplete link previews. A React 404 screen alone cannot set the initial HTTP status. The API generates [sitemap XML](http://localhost:5000/api/v1/sitemap.xml) using the public origin from `CLIENT_URL`. Keep it consistent with `VITE_SITE_URL`.

Development and staging deny crawling by default. Only a production-mode build with explicit `VITE_ALLOW_INDEXING=true` and an approved public HTTPS origin generates permissive robots rules. The public origin would need to serve `/api/v1/sitemap.xml`. The admin HTML contains a no-index directive. Authentication remains mandatory for private resources.
