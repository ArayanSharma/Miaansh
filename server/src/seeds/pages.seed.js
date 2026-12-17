import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { Page } from "../modules/pages/page.model.js";
import {
  CONTACT_BANNER,
  DEFAULT_PAGES,
  PAGE_STATUS,
  PAGE_KEYS,
} from "../modules/pages/page.constants.js";

const seedPages = async () => {
  try {
    await connectDB();
    await Page.init();

    for (const page of DEFAULT_PAGES) {
      const result = await Page.updateOne(
        { pageKey: page.pageKey },
        {
          $setOnInsert: {
            ...page,
            createdAt: new Date(),
            updatedAt: new Date(),
            description: "",
            banner: {
              heading: page.pageKey === PAGE_KEYS.SERVICES
                ? "One Aviation Partner.\nEndless Possibilities."
                : page.pageKey === PAGE_KEYS.ABOUT
                ? "Beyond Aviation.\nConnecting People, Places\nand Possibilities."
                : page.title,
              subheading: page.pageKey === PAGE_KEYS.SERVICES
                ? "From personalised helicopter charters and private aircraft to extraordinary celebrations and specialised aviation operations, explore solutions designed around your journey."
                : page.pageKey === PAGE_KEYS.ABOUT
                ? "Miaansh Aviation Services LLP brings together personalised aviation solutions, professional coordination and a customer-focused approach to make every journey extraordinary. From private charters to special occasions, we help turn travel requirements into seamless aviation experiences."
                : "",
              ...(page.pageKey === PAGE_KEYS.ABOUT && {
                buttons: [{ label: "Explore Our Services", href: "/services", variant: "primary" }],
              }),
              ...(page.pageKey === PAGE_KEYS.SERVICES && {
                buttons: [{ label: "Request a Charter", href: "/request-charter", variant: "primary" }],
              }),
              ...(page.pageKey === PAGE_KEYS.CONTACT && CONTACT_BANNER),
              ...(page.pageKey === PAGE_KEYS.BLOGS && {
                heading: "Beyond the Skies.\nDiscover a World of Possibilities.",
                subheading: "Explore expert perspectives, aviation insights, travel inspiration and practical guidance to help you make informed decisions about your next aviation experience.",
                buttons: [{ label: "Explore Our Latest Insights", href: "/blogs#featured-blogs", variant: "primary" }],
              }),
              ...(page.pageKey === PAGE_KEYS.GALLERY && {
                heading: "Extraordinary Journeys.\nCaptured in Every Frame.",
                subheading: "Discover the world of Miaansh Aviation through a collection of aviation photographs, aircraft showcases, memorable journeys and unique aerial experiences.",
                caption: "01  /  AVIATION EXPERIENCES",
                buttons: [{ label: "Explore Our Gallery", href: "/gallery#gallery-grid", variant: "primary" }],
              }),
              image: null,
              isVisible: page.pageKey !== PAGE_KEYS.HOME,
            },
            seo: {
              metaTitle: `${page.title} | Miaansh Aviation`,
              metaDescription: "",
              keywords: [],
              ogImage: null,
              noIndex: false,
            },
            status: PAGE_STATUS.DRAFT,
            showInNavigation: page.pageKey !== PAGE_KEYS.REQUEST_CHARTER,
            publishedAt: null,
          },
        },
        {
          upsert: true,
          runValidators: true,
          setDefaultsOnInsert: true,
          timestamps: false,
        }
      );

      if (result.upsertedCount > 0) {
        console.log(`Created: ${page.title}`);
      } else {
        console.log(`Already exists: ${page.title}`);
      }
    }

    await Page.updateMany(
      { createdAt: { $exists: false } },
      { $set: { createdAt: new Date() } }
    );

    await Page.updateMany(
      { updatedAt: { $exists: false } },
      { $set: { updatedAt: new Date() } }
    );

    console.log("Pages seeding completed");
  } catch (error) {
    console.error("Pages seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedPages();
