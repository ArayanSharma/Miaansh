import { z } from "zod";
import { ALLOWED_FEATURE_ICONS } from "../constants/section.constants";

import {
  baseContentFields,
  headingSchema,
  subheadingSchema,
  descriptionSchema,
  imageSchema,
  objectIdSchema,
  buttonsSchema,
  featureSchema,
} from "./common.schema";

export const heroSchema = z.object({
  ...baseContentFields,
  image: imageSchema,
  buttons: buttonsSchema,
});

export const aboutSchema = z.object({
  ...baseContentFields,

  image: imageSchema,

  secondaryImage: imageSchema,

  images: z.array(objectIdSchema).max(5).default([]),

  highlights: z
    .array(z.union([
      z.string().trim().min(1).max(200),
      z.object({
        title: z.string().trim().min(1).max(200),
        description: z.string().trim().max(1000).optional(),
        icon: z.enum(ALLOWED_FEATURE_ICONS).nullable().default(null),
      }),
    ]))
    .max(10)
    .default([]),

  buttons: buttonsSchema,
});

export const founderSchema = z.object({
  heading: headingSchema,

  subheading: subheadingSchema,

  name: z.string().trim().max(150).default(""),

  designation: z.string().trim().max(150).default(""),

  biography: descriptionSchema,

  quote: z.string().trim().max(500).default(""),

  image: imageSchema,
});

const missionItemSchema = z.object({
  title: headingSchema,
  description: descriptionSchema,
  image: imageSchema,
});

export const visionMissionSchema = z.object({
  ...baseContentFields,

  vision: missionItemSchema.default({
    title: "Our Vision",
    description: "",
    image: null,
  }),

  mission: missionItemSchema.default({
    title: "Our Mission",
    description: "",
    image: null,
  }),
});

export const featuresSchema = z.object({
  ...baseContentFields,
  image: imageSchema,

  items: z.array(featureSchema).max(20).default([]),
});

export const servicesSchema = z.object({
  ...baseContentFields,

  limit: z.coerce.number().int().min(1).max(30).default(6),

  featuredOnly: z.boolean().default(false),

  buttons: buttonsSchema,
});

export const gallerySchema = z.object({
  ...baseContentFields,

  limit: z.coerce.number().int().min(1).max(50).default(8),

  featuredOnly: z.boolean().default(false),

  showFilters: z.boolean().default(false),

  buttons: buttonsSchema,
});

export const testimonialsSchema = z.object({
  ...baseContentFields,

  limit: z.coerce.number().int().min(1).max(20).default(6),

  featuredOnly: z.boolean().default(false),
});

export const blogsSchema = z.object({
  searchHeading: headingSchema.optional(),
  searchDescription: descriptionSchema.optional(),
  articleIds: z.array(objectIdSchema).max(4).refine(
    (ids) => new Set(ids).size === ids.length, "Choose each article only once"
  ).optional(),
  ...baseContentFields,

  limit: z.coerce.number().int().min(1).max(30).default(3),

  featuredOnly: z.boolean().default(false),

  buttons: buttonsSchema,
});

export const faqSchema = z.object({
  ...baseContentFields,
  image: imageSchema,
  featuredOnly: z.boolean().default(false),

  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(50)
    .default(10),
});

export const ctaSchema = z.object({
  ...baseContentFields,

  backgroundImage: imageSchema,

  buttons: buttonsSchema,
});

export const formSectionSchema = z.object({
  ...baseContentFields,

  image: imageSchema,

  panelHeading: z.string().trim().max(200).optional(),
  panelDescription: z.string().trim().max(1000).optional(),
  formDescription: z.string().trim().max(500).optional(),
  submitButtonText: z
    .string()
    .trim()
    .min(1, "Submit button text is required")
    .max(80)
    .default("Submit Enquiry"),

  successMessage: z
    .string()
    .trim()
    .max(300)
    .default("Thank you! Our team will contact you shortly."),

  privacyText: z.string().trim().max(500).default(""),
});

export const newsletterSchema = z.object({
  ...baseContentFields,
  image: imageSchema,
  placeholder: z.string().trim().min(1).max(120),
  submitButtonText: z.string().trim().min(1).max(80),
  privacyText: z.string().trim().max(500).default(""),
}).strict();
