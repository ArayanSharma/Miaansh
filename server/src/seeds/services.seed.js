import mongoose from "mongoose";

import { connectDB } from "../config/db.js";

import { Service } from "../modules/services/service.model.js";

import {
  DEFAULT_SERVICES,
  SERVICE_STATUS,
} from "../modules/services/service.constants.js";

const seedServices = async () => {
  try {
    await connectDB();

    await Service.init();

    for (const service of DEFAULT_SERVICES) {
      const now = new Date();

      const result = await Service.updateOne(
        {
          $or: [{ slug: service.slug }, { title: service.title }],
        },
        {
          $setOnInsert: {
            ...service,
            shortDescription: service.shortDescription ?? "",
            thumbnail: null,
            banner: {
              heading: service.title,
              subheading: "",
              description: "",
              image: null,
              mobileImage: null,
              buttons: [],
              isVisible: true,
            },
            overview: {
              heading: `About ${service.title}`,
              description: "",
              image: null,
              secondaryImage: null,
              isVisible: true,
            },
            applications: {
              heading: "Charter Applications",
              description: "",
              items: [],
              isVisible: false,
            },
            benefits: {
              heading: "Service Benefits",
              description: "",
              items: [],
              isVisible: false,
            },
            gallery: {
              heading: "Gallery",
              images: [],
              isVisible: false,
            },
            cta: {
              heading: "Request a Charter",
              description: "",
              backgroundImage: null,
              buttons: [
                {
                  label: "Request a Charter",
                  href: "/request-charter",
                  variant: "primary",
                  target: "_self",
                },
              ],
              isVisible: true,
            },
            relatedServices: [],
            seo: {
              metaTitle: `${service.title} | Miaansh Aviation`,
              metaDescription: "",
              keywords: [],
              ogImage: null,
              noIndex: false,
            },
            mediaRefs: [],
            status: SERVICE_STATUS.DRAFT,
            isFeatured: false,
            publishedAt: null,
            createdAt: now,
            updatedAt: now,
          },
        },
        {
          upsert: true,
          collation: { locale: "en", strength: 2 },
          runValidators: true,
          setDefaultsOnInsert: true,
          timestamps: false,
        }
      );

      console.log(
        result.upsertedCount
          ? `Created: ${service.title}`
          : `Already exists: ${service.title}`
      );
    }

    console.log("Services seeding completed");
  } catch (error) {
    console.error(
      "Services seed failed:",
      error.message
    );
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedServices();
