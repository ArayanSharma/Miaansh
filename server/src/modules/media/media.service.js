import { Types } from "mongoose";
import { escapeRegex } from "../../common/utils/textEscaping.js";
import { Media } from "./media.model.js";
import { ApiError } from "../../common/utils/ApiError.js";
import { prepareFile } from "./media.utils.js";
import { storagePath, removeFile } from "../../config/storage.js";
import { MEDIA_FOLDERS } from "./media.constants.js";

async function discardUnused({ folder, publicId }) {
  try {
    // A lost acknowledgement does not prove that a database write failed.
    if (await Media.exists({ publicId, archivedAt: null })) return;
    await removeFile(storagePath(folder, publicId));
  } catch {
    console.error("Media cleanup deferred. Check stored filename", publicId);
  }
}

async function saveUploads(files, data, adminId) {
  if (!files?.length) throw new ApiError(400, "A file is required");
  const records = [];
  let writing = false;
  try {
    for (const file of files) {
      const _id = new Types.ObjectId();
      const fields = await prepareFile(file, data.folder, _id);
      records.push({ ...data, ...fields, _id, uploadedBy: adminId });
    }
    writing = true;
    if (records.length === 1) return [await Media.create(records[0])];
    return await Media.db.transaction(session => Media.insertMany(records, { session }));
  } catch (error) {
    for (const record of records) {
      if (writing) await discardUnused(record);
      else await removeFile(storagePath(record.folder, record.publicId));
    }
    throw error;
  } finally {
    await Promise.all(files.map(file => removeFile(file.path)));
  }
}

export const uploadMedia = async (file, data, adminId) => {
  const [media] = await saveUploads(file ? [file] : [], data, adminId);
  return media;
};

export const uploadMultipleMedia = saveUploads;

export const getAllMedia = async ({ page, limit, search, folder, sort }) => {
  const filter = { archivedAt: null, resourceType: folder === MEDIA_FOLDERS.DOCUMENTS ? "document" : "image" };

  if (folder) filter.folder = folder;

  if (search) {
    const searchRegex = new RegExp(escapeRegex(search), "i");
    filter.$or = [
      { title: searchRegex },
      { originalName: searchRegex },
      { altText: searchRegex },
    ];
  }

  const sortOptions = {
    newest: { createdAt: -1, _id: -1 },
    oldest: { createdAt: 1, _id: 1 },
    largest: { size: -1, _id: -1 },
    smallest: { size: 1, _id: 1 },
  };

  const skip = (page - 1) * limit;

  const [media, total] = await Promise.all([
    Media.find(filter)
      .sort(sortOptions[sort])
      .skip(skip)
      .limit(limit)
      .lean(),
    Media.countDocuments(filter),
  ]);

  return {
    items: media,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page * limit < total,
      hasPreviousPage: page > 1,
    },
  };
};

export const getMediaById = async (id) => {
  const media = await Media.findOne({ _id: id, archivedAt: null });
  if (!media) throw new ApiError(404, "Media not found");
  return media;
};

export const updateMedia = async (id, data) => {
  const media = await Media.findOneAndUpdate(
    { _id: id, archivedAt: null },
    { $set: data },
    { returnDocument: "after", runValidators: true }
  );

  if (!media) throw new ApiError(404, "Media not found");
  return media;
};

export const replaceMedia = async (id, file, type = "image") => {
  if (!file) throw new ApiError(400, "A new file is required");
  let replacement;
  try {
    const media = await getMediaById(id);
    if (media.resourceType !== type) throw new ApiError(400, "Media type mismatch");
    replacement = await prepareFile(file, media.folder, id);
    const updated = await Media.findOneAndUpdate(
      { _id: id, publicId: media.publicId, archivedAt: null },
      { $set: replacement },
      { returnDocument: "after", runValidators: true }
    );
    if (!updated) throw new ApiError(409, "Media was modified by another request");
    await discardUnused(media);
    return updated;
  } catch (error) {
    if (replacement) await discardUnused(replacement);
    throw error;
  } finally {
    await removeFile(file.path);
  }
};

// Check draft content as well. Structured CMS blocks store their IDs in mediaRefs.
const references = {
  Admin: ["avatar"],
  Banner: ["desktopImage", "mobileImage", "foregroundImage"],
  Page: ["banner.image", "banner.secondaryImage", "banner.mobileImage", "seo.ogImage"],
  Section: ["mediaRefs"],
  Settings: ["mediaRefs", "branding.logo", "branding.footerLogo", "branding.favicon", "seo.ogImage"],
  Service: ["mediaRefs", "thumbnail", "banner.image", "banner.mobileImage", "overview.image",
    "overview.secondaryImage", "highlights.items.image", "benefits.items.image", "options.items.image",
    "applications.items.image", "process.items.image", "cta.mobileImage", "cta.backgroundImage", "gallery.images", "seo.ogImage"],
  Blog: ["featuredImage", "thumbnail", "contentImages", "author.avatar", "seo.ogImage"],
  BlogCategory: ["coverImage"],
  Gallery: ["image"],
  GalleryCategory: ["coverImage"],
  Testimonial: ["avatar", "coverImage"],
};

export const deleteMedia = async (id) => {
  const media = await getMediaById(id);
  const matches = await Promise.all(Object.entries(references).map(([model, fields]) =>
    Media.db.model(model).exists({ $or: fields.map(field => ({ [field]: media._id })) })
  ));
  if (matches.some(Boolean)) {
    throw new ApiError(409, "Remove this image from all content, including drafts, before archiving it.");
  }

  const result = await Media.updateOne(
    { _id: id, archivedAt: null, updatedAt: media.updatedAt, publicId: media.publicId },
    { $set: { archivedAt: new Date() } }
  );
  if (!result.modifiedCount) throw new ApiError(409, "Image changed. Refresh the library and try again.");
  await discardUnused(media);
};
