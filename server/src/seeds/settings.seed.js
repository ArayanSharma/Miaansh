import mongoose from "mongoose";

import { connectDB } from "../config/db.js";
import { Settings } from "../modules/settings/settings.model.js";
import { SETTINGS_KEY, DEFAULT_SETTINGS } from "../modules/settings/settings.constants.js";

const seedSettings = async () => {
  try {
    await connectDB();
    await Settings.init();

    const result = await Settings.updateOne(
      { key: SETTINGS_KEY },
      {
        $setOnInsert: {
          ...DEFAULT_SETTINGS,
          mediaRefs: [],
          updatedBy: null,
          revision: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      },
      {
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
        timestamps: false,
      }
    );

    if (result.upsertedCount) {
      console.log("Website settings created");
    } else {
      console.log("Website settings already exist");
    }
  } catch (error) {
    console.error("Settings seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedSettings();
