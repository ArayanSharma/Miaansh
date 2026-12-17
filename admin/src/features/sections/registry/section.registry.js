import { HeroEditor } from "../components/editors/HeroEditor";
import { AboutEditor } from "../components/editors/AboutEditor";
import { FounderEditor } from "../components/editors/FounderEditor";

import { VisionMissionEditor } from "../components/editors/VisionMissionEditor";

import { FeaturesEditor } from "../components/editors/FeaturesEditor";

import { CollectionEditor } from "../components/editors/CollectionEditor";

import { CtaEditor } from "../components/editors/CtaEditor";

import { FormSectionEditor } from "../components/editors/FormSectionEditor";

import {
  heroSchema,
  aboutSchema,
  founderSchema,
  visionMissionSchema,
  featuresSchema,
  servicesSchema,
  gallerySchema,
  testimonialsSchema,
  blogsSchema,
  faqSchema,
  ctaSchema,
  newsletterSchema,
  formSectionSchema,
} from "../schemas/section.schema";

export const SECTION_REGISTRY = Object.freeze({
  hero: {
    Editor: HeroEditor,
    schema: heroSchema,
  },

  about: {
    Editor: AboutEditor,
    schema: aboutSchema,
  },

  founder: {
    Editor: FounderEditor,
    schema: founderSchema,
  },

  "vision-mission": {
    Editor: VisionMissionEditor,
    schema: visionMissionSchema,
  },

  features: {
    Editor: FeaturesEditor,
    schema: featuresSchema,
  },

  services: {
    Editor: CollectionEditor,
    schema: servicesSchema,
  },

  gallery: {
    Editor: CollectionEditor,
    schema: gallerySchema,
  },

  testimonials: {
    Editor: CollectionEditor,
    schema: testimonialsSchema,
  },

  blogs: {
    Editor: CollectionEditor,
    schema: blogsSchema,
  },

  faq: {
    Editor: CollectionEditor,
    schema: faqSchema,
  },

  cta: {
    Editor: CtaEditor,
    schema: ctaSchema,
  },

  newsletter: {
    Editor: FormSectionEditor,
    schema: newsletterSchema,
  },

  enquiry: {
    Editor: FormSectionEditor,
    schema: formSectionSchema,
  },

  "contact-form": {
    Editor: FormSectionEditor,
    schema: formSectionSchema,
  },
});

export function getSectionConfig(type) {
  return Object.hasOwn(SECTION_REGISTRY, type)
    ? SECTION_REGISTRY[type]
    : null;
}
