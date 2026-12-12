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
