import { checkSitemapVisibility, sitemap } from "./sitemap.js";
import { publicNewsletter } from "../modules/newsletters/newsletter.routes.js";
import { Router } from "express";
import pagePublicRoutes from "../modules/pages/page.public.routes.js";
import sectionPublicRoutes from "../modules/sections/section.public.routes.js";
import bannerPublicRoutes from "../modules/banners/banner.public.routes.js";
import servicePublicRoutes from "../modules/services/service.public.routes.js";
import galleryPublicRoutes from "../modules/gallery/gallery.public.routes.js";
import blogPublicRoutes from "../modules/blogs/blog.public.routes.js";
import testimonialPublicRoutes from "../modules/testimonials/testimonial.public.routes.js";
import faqPublicRoutes from "../modules/faqs/faq.public.routes.js";
import enquiryPublicRoutes from "../modules/enquiries/enquiry.public.routes.js";
import contactPublicRoutes from "../modules/contacts/contact.public.routes.js";
import settingsPublicRoutes from "../modules/settings/settings.public.routes.js";

const router = Router();

router.get(["/sitemap.xml", "/services/sitemap.xml", "/blogs/sitemap.xml"], checkSitemapVisibility);
router.get("/sitemap.xml", sitemap);

router.use("/pages", sectionPublicRoutes);
router.use("/pages", pagePublicRoutes);
router.use("/banners", bannerPublicRoutes);
router.use("/services", servicePublicRoutes);
router.use("/gallery", galleryPublicRoutes);
router.use("/blogs", blogPublicRoutes);
router.use("/testimonials", testimonialPublicRoutes);
router.use("/faqs", faqPublicRoutes);
router.use("/newsletters", publicNewsletter);
router.use("/enquiries", enquiryPublicRoutes);
router.use("/contacts", contactPublicRoutes);
router.use("/settings", settingsPublicRoutes);

export default router;
