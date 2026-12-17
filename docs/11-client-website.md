# 11. Client Website (`client/`)

The Client Website is an independent React + Vite application (`Port: 5173`) serving the public Miaansh Aviation experience based on the approved Figma design and backed by public CMS APIs.

---

## 1. Public Pages & Routes

| Page Component | Route (Planned) | Feature Folder | Status |
| :--- | :--- | :--- | :--- |
| `HomePage.jsx` | `/` | `features/home/` | Confirmed |
| `AboutPage.jsx` | `/about-us` | `features/about/` | Confirmed |
| `ServicesPage.jsx` | `/services` | `features/services/` | Confirmed |
| `ServiceDetailsPage.jsx` | `/services/:slug` | `features/services/` | Confirmed |
| `RequestCharterPage.jsx` | `/request-charter` | `features/enquiries/` | Confirmed |
| `GalleryPage.jsx` | `/gallery` | `features/gallery/` | Confirmed |
| `BlogsPage.jsx` | `/blogs` | `features/blogs/` | Confirmed |
| `BlogDetailsPage.jsx` | `/blogs/:slug` | `features/blogs/` | Confirmed |
| `ContactPage.jsx` | `/contact` | `features/contact/` | Confirmed |
| `PrivacyPolicyPage.jsx` | `/privacy-policy` | `features/legal/` | **Proposed** |
| `TermsPage.jsx` | `/terms` | `features/legal/` | **Proposed** |
| `NotFoundPage.jsx` | `*` | `src/pages/` | Confirmed |

---

## 2. Layout & Global Context

- **`MainLayout.jsx`**: Wraps public routes with `Navbar.jsx`, `MobileNavbar.jsx`, `Footer.jsx`, `SocialLinks.jsx`, and `ScrollToTop.jsx`.
- **`SettingsContext.jsx` (`useSettings`)**: Loads `GET /api/v1/settings` once at app startup to hydrate company logo, phone, email, address, social links, and footer content across the navbar, footer, and contact blocks.

---

## 3. Feature Modules Breakdown

| Feature | Key Components & Hooks |
| :--- | :--- |
| **`cms/`** | `pageApi.js`, `usePageContent.js`, `SectionRenderer.jsx`, `sectionRegistry.js` — fetches published page data and renders visible sections in backend order. |
| **`home/`** | `HeroSection`, `AboutSection`, `ServicesSection`, `StrengthsSection`, `FounderSection`, `GallerySection`, `TestimonialsSection`, `BlogsSection`. |
| **`about/`** | `CompanyIntroduction`, `VisionMission`, `OurStrengths`, `FounderProfile`. |
| **`banners/`** | `BannerSlider.jsx`, `useBanners.js` — renders active promotional/hero banners. |
| **`services/`** | `ServiceGrid`, `ServiceCard`, `ServiceOverview`, `ServiceBenefits`, `ServiceApplications`, `RelatedServices`, `useServices`, `useServiceDetails`. |
| **`enquiries/`** | `CharterForm.jsx`, `EnquirySection.jsx`, `enquirySchema.js` — validated charter request form submitting to `POST /api/v1/enquiries`. |
| **`gallery/`** | `GalleryFilters`, `GalleryGrid`, `GalleryCard`, `GalleryLightbox`, `useGallery`. |
| **`blogs/`** | `BlogGrid`, `BlogCard`, `BlogContent`, `RelatedBlogs`, `useBlogs`, `useBlogDetails`. |
| **`testimonials/`** | `TestimonialCarousel`, `TestimonialCard`, `useTestimonials`. |
| **`faqs/`** | `FAQSection`, `FAQAccordion`, `useFAQs`. |
| **`contact/`** | `ContactForm`, `ContactInformation`, `ContactMap`, `contactSchema.js` — submitting to `POST /api/v1/contacts`. |

---

The Services directory at `/services` renders the CMS page banner, the `services-list` section and the `cta` section. It accepts the older `services-listing` key as a fallback. The directory retrieves all published services in display order using the existing paginated endpoint. Its card numbering follows that order. The homepage carousel continues to use its own CMS limit and featured setting.

## 4. Public Content Guarantees

1. **Published & Visible Only:** Client pages never display draft pages, hidden sections (`isVisible: false`), or inactive banners/items.
2. **Client Validation + Server Validation:** `CharterForm` and `ContactForm` validate locally via React Hook Form + Zod before posting, and gracefully display server validation messages via `getErrorMessage.js`.
3. **Resilient Loading States:** All async sections use `Loader.jsx`, `EmptyState.jsx`, and `ErrorState.jsx` without breaking surrounding sections.
4. **Page SEO:** Home, About Us and Our Services use `shared/components/SEO.jsx` to apply the page title, description, canonical URL, Open Graph metadata and indexing preference from Admin → Pages → SEO Settings. These tags are applied by the client after loading the published CMS page.

### Our Services navigation

The header keeps the CMS directory link separate from the disclosure button. ServicesMenu opens after 100 ms of mouse hover and allows 180 ms to cross to the panel. Tab or hover selects a preview. Escape restores focus to the button. Outside clicks, navigation and leaving the disclosure close it. Below 64rem the same links expand in the existing Sheet and selecting a link closes the drawer.

MainLayout shares the directory request between ServicesGridSection and both disclosures. First use loads GET /api/v1/services with limit=100 and sort=order, following pagination.hasNextPage. The public service module restricts results to published records. Refresh the site to see new publications. ServicePreview uses listing thumbnails and summaries, retaining the previous photo during the fade. Missing media uses a plane icon. The CSS moves the panel, arrows and preview copy only when motion is allowed. View All Services remains available during loading, errors and empty results.

The existing getServicePath helper builds /services/:slug. ServiceDetailsPage reads GET /api/v1/services/:slug and renders the visible banner, overview and CTA with a nested canonical URL.

The supplied proposal checklist covers eleven services. The development listing returned four with thumbnails (Helicopter Charter Services, Wedding Helicopter Service, Helicopter for Elections and Private Charters). Corporate & Wedding Charters, Big Aircraft Charters, VVIP Charters, Helicopter Flower Dropping, Helicopter Joy Rides, Helicopter and Aircraft for Aerial Surveys and Other Aviation Services were absent from public results. They will appear in display order once published. No menu-specific records are needed.

### Article details

All article links use getBlogPath. The lazy BlogDetailsPage route at /blogs/:slug uses useBlogDetails and the shared cancellable Axios resource. GET /api/v1/blogs/:slug requires a published post in an active category. Invalid or missing posts show the existing 404 page. The related endpoint at /api/v1/blogs/:slug/related?limit=3 excludes the current post, prioritizes category and tag matches and then uses recent published posts. The Blogs page's visible CTA is shared.

In Admin ? Blogs ? Edit, choose Article layout inside a list or on an empty line. Type a title, use Shift+Enter for its description and Enter for the next item. Insert photos with the Media Library inside an image card. Choose Standard to remove the layout. Save the post using the existing publish workflow.

The editor still saves HTML. The server permits data-layout values featureGrid and imageCards on unordered lists and timeline on ordered lists. Existing posts require no migration. BlogContent reconstructs allowed elements from inert HTML, resolves data-media-id against contentImages and ignores embedded source URLs. The main photo loads eagerly with a thumbnail fallback. Other images load lazily. Cards stack on phones and related articles use one, two or three columns. IntersectionObserver reveals article elements once and reduced motion keeps them static.

LinkedIn, Facebook and X use the encoded canonical address. Configure VITE_SITE_URL and the API CLIENT_URL to the public website origin. Client-rendered SEO adds article metadata and BlogPosting JSON-LD. Crawlers that skip JavaScript may miss these. The server exposes GET /api/v1/blogs/sitemap.xml for published posts in active categories without noIndex. Proxy this endpoint on the public website origin before submitting a sitemap. The existing robots.txt blocks crawling and remains unchanged pending launch approval.

The newsletter preview is disabled in development and omitted from production. No email data is collected.
