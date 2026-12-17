import { adminNewsletter } from "../modules/newsletters/newsletter.routes.js";
import { Router } from "express";
import mediaRoutes from "../modules/media/media.routes.js";
import pageAdminRoutes from "../modules/pages/page.admin.routes.js";
import sectionAdminRoutes from "../modules/sections/section.admin.routes.js";
import bannerAdminRoutes from "../modules/banners/banner.admin.routes.js";
import serviceAdminRoutes from "../modules/services/service.admin.routes.js";
import galleryAdminRoutes from "../modules/gallery/gallery.admin.routes.js";
import blogAdminRoutes from "../modules/blogs/blog.admin.routes.js";
import testimonialAdminRoutes from "../modules/testimonials/testimonial.admin.routes.js";
import faqAdminRoutes from "../modules/faqs/faq.admin.routes.js";
import enquiryAdminRoutes from "../modules/enquiries/enquiry.admin.routes.js";
import contactAdminRoutes from "../modules/contacts/contact.admin.routes.js";
import settingsAdminRoutes from "../modules/settings/settings.admin.routes.js";

const router = Router();

router.use("/media", mediaRoutes);
router.use("/pages", pageAdminRoutes);
router.use("/sections", sectionAdminRoutes);
router.use("/banners", bannerAdminRoutes);
router.use("/services", serviceAdminRoutes);
router.use("/gallery", galleryAdminRoutes);
router.use("/blogs", blogAdminRoutes);
router.use("/testimonials", testimonialAdminRoutes);
router.use("/faqs", faqAdminRoutes);
router.use("/newsletters", adminNewsletter);
router.use("/enquiries", enquiryAdminRoutes);
router.use("/contacts", contactAdminRoutes);
router.use("/settings", settingsAdminRoutes);

export default router;
