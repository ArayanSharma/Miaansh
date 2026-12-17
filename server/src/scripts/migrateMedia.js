import { createHash } from "node:crypto";
import { readdir, readFile, writeFile, rename } from "node:fs/promises";
import path from "node:path";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { env } from "../config/env.js";
import { deliveryPath, ensureDirectory, initializeStorage, localFields, storagePath, uploadRoot } from "../config/storage.js";
import { inspectImage } from "../modules/media/imageFile.js";
import { MEDIA_FOLDERS } from "../modules/media/media.constants.js";
import { Media } from "../modules/media/media.model.js";

const directory = path.join(uploadRoot, ".migration");
const args = process.argv.slice(2);
const verifyOnly = args.includes("--verify");
const digest = bytes => createHash("sha256").update(bytes).digest("hex");

async function download(row) {
  const source = new URL(row.url);
  if (source.origin !== "https://res.cloudinary.com" || source.username || source.password ||
      !/^\/[^/]+\/image\/upload\/v\d+\//.test(source.pathname) || row.size > 25 * 1024 ** 2) {
    throw new Error("Unexpected source or size");
  }
  const response = await fetch(source, { redirect: "error", signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error("Download failed: " + response.status);
  const chunks = [];
  let length = 0;
  for await (const chunk of response.body) {
    length += chunk.length;
    if (length > row.size) throw new Error("Original larger than expected");
    chunks.push(chunk);
  }
  if (length !== row.size) throw new Error("Incomplete download");
  return Buffer.concat(chunks);
}

async function prepare(row) {
  const manifest = path.join(directory, row._id + ".json");
  let entry;
  try {
    entry = JSON.parse(await readFile(manifest, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const remote = row.url.startsWith("https://");
  if (remote && verifyOnly) throw new Error("Still using remote storage");
  if (!remote && row.archivedAt) return;
  if (remote && !entry) {
    const bytes = await download(row);
    const extension = row.mimeType === "image/jpeg" ? "jpg" : row.format;
    entry = {
      original: { url: row.url, publicId: row.publicId },
      local: localFields(row.folder, extension, row._id),
      folder: row.folder, size: row.size, sha256: digest(bytes),
    };
    const filename = storagePath(row.folder, entry.local.publicId);
    await writeFile(filename, bytes, { flag: "wx", mode: 0o600 });
    await writeFile(manifest + ".tmp", JSON.stringify(entry), { mode: 0o600 });
    await rename(manifest + ".tmp", manifest);
  }
  if (remote && (row.publicId !== entry.original.publicId || row.url !== entry.original.url)) {
    throw new Error("Source changed since staging");
  }
  const target = remote ? entry.local : row;
  const filename = storagePath(row.folder, target.publicId);
  const expectedUrl = deliveryPath(row.folder, target.publicId, row._id);
  if (target.url !== expectedUrl) throw new Error("Unexpected delivery URL");
  const bytes = await readFile(filename);
  const migrated = entry && target.publicId === entry.local.publicId;
  if (bytes.length !== row.size || (migrated && (digest(bytes) !== entry.sha256 ||
      row.folder !== entry.folder || target.url !== entry.local.url))) {
    throw new Error("File verification failed");
  }
  if (row.resourceType === "image") {
    const image = await inspectImage(bytes, row.mimeType);
    if (image.width !== row.width || image.height !== row.height || !filename.endsWith("." + image.format)) {
      throw new Error("Unexpected dimensions or format");
    }
    await image.decoder.stats();
  }
  if (!remote) return;
  return { updateOne: {
    filter: { _id: row._id, ...entry.original, folder: row.folder, size: row.size, updatedAt: row.updatedAt },
    update: { $set: entry.local },
  } };
}

async function reportUntrackedFiles(rows) {
  const tracked = new Set(rows.filter(row => !row.archivedAt).map(row => row.folder + "/" + row.publicId));
  let count = 0;
  for (const folder of [...Object.values(MEDIA_FOLDERS), ".staging"]) {
    for (const name of await readdir(path.join(uploadRoot, folder))) {
      if (!tracked.has(folder + "/" + name)) {
        count++;
        console.warn("Review untracked file", folder, name);
      }
    }
  }
  console.log("Untracked files:", count);
}

async function migrate() {
  if (env.NODE_ENV === "production" && !args.includes("--production")) throw new Error("Pass --production explicitly");
  await initializeStorage();
  await ensureDirectory(directory);
  mongoose.set("autoIndex", false);
  mongoose.set("autoCreate", false);
  await connectDB();
  const rows = await Media.find().lean();
  if (verifyOnly) await reportUntrackedFiles(rows);
  const changes = [];
  let failures = 0;
  async function worker() {
    while (rows.length) {
      const row = rows.pop();
      try {
        const change = await prepare(row);
        if (change) changes.push(change);
      } catch (error) {
        failures++;
        console.error("Check media", String(row._id), error.code || error.message);
      }
    }
  }
  console.log("Checking", rows.length, "media records");
  await Promise.all([worker(), worker(), worker()]);
  if (failures) throw new Error(failures + " files failed verification. Database unchanged.");
  console.log("Verified all files. Remote records:", changes.length);
  if (verifyOnly || !changes.length || !args.includes("--apply")) return;

  // Keep Media IDs, timestamps and CMS references intact. Any conflict aborts the entire switch.
  await mongoose.connection.transaction(async session => {
    const result = await Media.collection.bulkWrite(changes, { session });
    if (result.matchedCount !== changes.length) throw new Error("Records changed during migration");
  });
  console.log("Switched", changes.length, "records to local storage");
}

try {
  await migrate();
} catch (error) {
  console.error("Migration stopped", error.code || error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
