import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { Admin } from "../modules/auth/admin.model.js";
import { BlogCategory } from "../modules/blogs/categories/category.model.js";
import { createCategorySchema } from "../modules/blogs/categories/category.validator.js";

const categories = [
  ["Helicopter Charters", "helicopter-charters", "helicopter-charter"],
  ["Private Aviation", "private-aviation"],
  ["Wedding Aviation", "wedding-aviation"],
  ["Corporate Travel", "corporate-travel"],
  ["Travel Experiences", "travel-experiences"],
  ["Industry Insights", "industry-insights"],
];

try {
  await connectDB();
  const admin = await Admin.findOne({ accountKey: "primary" }).select("_id");
  if (!admin) throw new Error("Seed the primary administrator first");
  await BlogCategory.init();
  for (const [index, [name, slug, alias]] of categories.entries()) {
    const record = createCategorySchema.parse({ name, slug, order: (index + 1) * 10 });
    const result = await BlogCategory.updateOne(
      { $or: [{ slug: { $in: [slug, alias].filter(Boolean) } }, { name }] },
      { $setOnInsert: { ...record, createdBy: admin._id, createdAt: new Date(), updatedAt: new Date() } },
      { upsert: true, timestamps: false, runValidators: true, collation: { locale: "en", strength: 2 } }
    );
    console.log(result.upsertedCount ? `Created ${slug}` : `Kept existing category for ${slug}`);
  }
} catch (error) {
  console.error("Blog category seed failed", error.name);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
