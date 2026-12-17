import { Media } from "./media.model.js";
import { env } from "../../config/env.js";
import { ApiError } from "../../common/utils/ApiError.js";
import {
  validateImageBuffer,
  uploadToCloudinary,
  deleteFromCloudinary,
} from "./media.utils.js";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const cleanupCloudAsset = async (publicId) => {
  try {
    await deleteFromCloudinary(publicId);
  } catch {
    console.error("Cloudinary cleanup failed", { publicId });
  }
};

const storeMedia = async (file, detectedType, data, adminId) => {
  const result = await uploadToCloudinary(file.buffer, data.folder);

  try {
    return await Media.create({
      title: data.title,
      altText: data.altText,
      originalName: file.originalname,
      publicId: result.public_id,
      url: result.secure_url,
      resourceType: result.resource_type,
      mimeType: detectedType.mime,
      format: result.format,
      size: result.bytes,
      width: result.width,
      height: result.height,
      folder: data.folder,
      uploadedBy: adminId,
    });
  } catch (error) {
    await cleanupCloudAsset(result.public_id);
    throw error;
  }
};

export const uploadMedia = async (file, data, adminId) => {
  if (!file) throw new ApiError(400, "Image is required");

  const detectedType = await validateImageBuffer(file);
  return storeMedia(file, detectedType, data, adminId);
};

export const uploadMultipleMedia = async (files, data, adminId) => {
  if (!files?.length) {
    throw new ApiError(400, "At least one image is required");
  }

  const validatedFiles = [];
  // Validate the whole batch before uploading the first file.
  for (const file of files) {
    validatedFiles.push({ file, detectedType: await validateImageBuffer(file) });
  }

  const uploadedMedia = [];

  try {
    for (const { file, detectedType } of validatedFiles) {
      const media = await storeMedia(file, detectedType, data, adminId);
      uploadedMedia.push(media);
    }
    return uploadedMedia;
  } catch (error) {
    for (const media of uploadedMedia) {
      try {
        await deleteFromCloudinary(media.publicId);
        await Media.deleteOne({ _id: media._id });
      } catch {
        console.error("Media rollback failed", { mediaId: media._id });
      }
    }
    throw error;
  }
};

export const getAllMedia = async ({ page, limit, search, folder, sort }) => {
  const filter = { archivedAt: null };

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
    { new: true, runValidators: true }
  );

  if (!media) throw new ApiError(404, "Media not found");
  return media;
};

export const replaceMedia = async (id, file) => {
  const media = await getMediaById(id);

  if (!file) throw new ApiError(400, "New image is required");

  const detectedType = await validateImageBuffer(file);
  const oldPublicId = media.publicId;
  const result = await uploadToCloudinary(file.buffer, media.folder);

  let updatedMedia;

  try {
    updatedMedia = await Media.findOneAndUpdate(
      { _id: id, publicId: oldPublicId, archivedAt: null },
      {
        $set: {
          originalName: file.originalname,
          publicId: result.public_id,
          url: result.secure_url,
          mimeType: detectedType.mime,
          format: result.format,
          size: result.bytes,
          width: result.width,
          height: result.height,
        },
      },
      { new: true, runValidators: true }
    );

    if (!updatedMedia) {
      throw new ApiError(409, "Media was modified by another request");
    }
  } catch (error) {
    await cleanupCloudAsset(result.public_id);
    throw error;
  }

  await cleanupCloudAsset(oldPublicId);
  return updatedMedia;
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

  // Preserve the Cloudinary asset and ID, including for any concurrent readers.
  const result = await Media.updateOne(
    { _id: id, archivedAt: null, updatedAt: media.updatedAt },
    { $set: { archivedAt: new Date() } }
  );
  if (!result.modifiedCount) throw new ApiError(409, "Image changed. Refresh the library and try again.");
};
