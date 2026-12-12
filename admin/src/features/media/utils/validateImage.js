import { MEDIA_CONFIG } from "../constants/media.constants";

export function validateImage(file) {
  if (!(file instanceof File)) {
    return "Invalid image file.";
  }

  if (!MEDIA_CONFIG.ALLOWED_TYPES.includes(file.type)) {
    return "Only JPEG, PNG, WebP and AVIF images are allowed.";
  }

  if (file.size === 0) {
    return "Image file is empty.";
  }

  if (file.size > MEDIA_CONFIG.MAX_FILE_SIZE) {
    return "Image size must not exceed 5 MB.";
  }

  return null;
}

export function validateImages(
  files,
  maxFiles = MEDIA_CONFIG.MAX_FILES
) {
  if (!files.length) {
    return "Please select at least one image.";
  }

  if (files.length > maxFiles) {
    return `You can upload a maximum of ${maxFiles} images.`;
  }

  for (const file of files) {
    const error = validateImage(file);

    if (error) {
      return `${file.name}: ${error}`;
    }
  }

  return null;
}
