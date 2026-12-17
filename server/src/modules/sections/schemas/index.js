import { SECTION_TYPES } from "../section.constants.js";
import { heroSchema } from "./hero.schema.js";
import { aboutSchema } from "./about.schema.js";
import { founderSchema } from "./founder.schema.js";
import { visionMissionSchema } from "./visionMission.schema.js";
import { featuresSchema } from "./features.schema.js";
import { servicesSchema } from "./services.schema.js";
import { gallerySchema } from "./gallery.schema.js";
import { testimonialsSchema } from "./testimonials.schema.js";
import { blogsSchema } from "./blogs.schema.js";
import { faqSchema } from "./faq.schema.js";
import { ctaSchema } from "./cta.schema.js";
import { newsletterSchema } from "./newsletter.schema.js";
import { enquirySchema } from "./enquiry.schema.js";

export const sectionSchemaRegistry = Object.freeze({
  [SECTION_TYPES.HERO]: heroSchema,
  [SECTION_TYPES.ABOUT]: aboutSchema,
  [SECTION_TYPES.FOUNDER]: founderSchema,
  [SECTION_TYPES.VISION_MISSION]: visionMissionSchema,
  [SECTION_TYPES.FEATURES]: featuresSchema,
  [SECTION_TYPES.SERVICES]: servicesSchema,
  [SECTION_TYPES.GALLERY]: gallerySchema,
  [SECTION_TYPES.TESTIMONIALS]: testimonialsSchema,
  [SECTION_TYPES.BLOGS]: blogsSchema,
  [SECTION_TYPES.FAQ]: faqSchema,
  [SECTION_TYPES.CTA]: ctaSchema,
  [SECTION_TYPES.NEWSLETTER]: newsletterSchema,
  [SECTION_TYPES.ENQUIRY]: enquirySchema,
});
