import { Media } from "./media.model.js";
import { ApiError } from "../../common/utils/ApiError.js";

export const validateMediaReferences = async (mediaIds = []) => {
  const ids = [...new Set(mediaIds.filter(Boolean).map((id) => id.toString()))];

  if (!ids.length) return;

  const existingMedia = await Media.find({ _id: { $in: ids }, archivedAt: null, resourceType: "image" })
    .select("_id")
    .lean();

  const existingIds = new Set(existingMedia.map((media) => media._id.toString()));
  const missingIds = ids.filter((id) => !existingIds.has(id));

  if (missingIds.length) {
    throw new ApiError(400, "One or more media references are invalid", missingIds);
  }
};
