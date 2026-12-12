import bcrypt from "bcrypt";
import mongoose from "mongoose";

import { connectDB } from "../config/db.js";
import { env } from "../config/env.js";
import { Admin } from "../modules/auth/admin.model.js";

const seedAdmin = async () => {
  try {
    await connectDB();
    await Admin.init();

    const existingAdmin = await Admin.findOne({ accountKey: "primary" });

    if (existingAdmin) {
      console.log("Admin already exists");
      return;
    }

    if (!env.ADMIN_NAME || !env.ADMIN_EMAIL || !env.ADMIN_PASSWORD) {
      throw new Error("Admin credentials are missing");
    }

    if (Buffer.byteLength(env.ADMIN_PASSWORD, "utf8") > 72) {
      throw new Error("Password exceeds bcrypt's 72-byte limit");
    }

    const hashedPassword = await bcrypt.hash(env.ADMIN_PASSWORD, 12);

    await Admin.create({
      name: env.ADMIN_NAME,
      email: env.ADMIN_EMAIL,
      password: hashedPassword,
    });

    console.log("Admin created successfully");
  } catch (error) {
    console.error("Admin seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedAdmin();
