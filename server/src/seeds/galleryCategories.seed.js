import mongoose from "mongoose";

import { connectDB } from "../config/db.js";

import { GalleryCategory } from "../modules/gallery/categories/category.model.js";

import {
  DEFAULT_GALLERY_CATEGORIES,
  GALLERY_STATUS,
} from "../modules/gallery/gallery.constants.js";

const seedGalleryCategories = async () => {
  try {
    await connectDB();
    await GalleryCategory.init();

    for (const category of DEFAULT_GALLERY_CATEGORIES) {
      const now = new Date();

      const result = await GalleryCategory.updateOne(
        { categoryKey: category.categoryKey },
        {
          $setOnInsert: {
            ...category,
            description: "",
            coverImage: null,
            status: GALLERY_STATUS.ACTIVE,
            createdBy: null,
            updatedBy: null,
            createdAt: now,
            updatedAt: now,
          },
        },
        {
          upsert: true,
          runValidators: true,
          setDefaultsOnInsert: true,
          timestamps: false,
        }
      );

      console.log(
        result.upsertedCount
          ? `Created: ${category.name}`
          : `Already exists: ${category.name}`
      );
    }

    console.log("Gallery categories seeding completed");
  } catch (error) {
    console.error("Gallery categories seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedGalleryCategories();
