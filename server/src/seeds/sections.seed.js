import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { Page } from "../modules/pages/page.model.js";
import { Section } from "../modules/sections/section.model.js";
import { DEFAULT_SECTIONS } from "../modules/sections/section.defaults.js";
import { validateSectionContent, extractMediaRefs } from "../modules/sections/section.utils.js";
import { validateMediaReferences } from "../modules/media/media.reference.js";

const seedSections = async () => {
  try {
    await connectDB();
    await Section.init();

    const pages = await Page.find().lean();
    const pageMap = new Map(pages.map((page) => [page.pageKey, page]));

    for (const pageKey of Object.keys(DEFAULT_SECTIONS)) {
      if (!pageMap.has(pageKey)) throw new Error(`Page ${pageKey} not found. Run seed:pages first.`);
    }

    for (const [pageKey, sections] of Object.entries(DEFAULT_SECTIONS)) {
      const page = pageMap.get(pageKey);

      for (const [index, section] of sections.entries()) {
        const content = validateSectionContent(section.type, section.content);
        const mediaRefs = extractMediaRefs(content);
        await validateMediaReferences(mediaRefs);

        const result = await Section.updateOne(
          { page: page._id, sectionKey: section.sectionKey },
          {
            $setOnInsert: {
              page: page._id,
              sectionKey: section.sectionKey,
              name: section.name,
              type: section.type,
              content,
              mediaRefs,
              order: (index + 1) * 10,
              isVisible: false,
              updatedBy: null,
              createdAt: new Date(),
              updatedAt: new Date(),
            },
          },
          { upsert: true, runValidators: true, setDefaultsOnInsert: true, timestamps: false }
        );

        console.log(result.upsertedCount ? `Created: ${pageKey}/${section.sectionKey}` : `Already exists: ${pageKey}/${section.sectionKey}`);
      }
    }

    console.log("Sections seeding completed");
  } catch (error) {
    console.error("Sections seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedSections();
