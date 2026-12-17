import { ApiError } from "../../common/utils/ApiError.js";
import { generateSlug } from "../../common/utils/generateSlug.js";

export const extractServiceMediaRefs = (service) => {
  const ids = [
    service.thumbnail,
    service.banner?.image,
    service.banner?.mobileImage,
    service.overview?.image,
    service.overview?.secondaryImage,
    ...(service.applications?.items ?? []).map((item) => item.image),
    ...(service.benefits?.items ?? []).map((item) => item.image),
    ...(service.gallery?.images ?? []),
    ...["highlights", "options", "process"].flatMap(key =>
      (service[key]?.items ?? []).map(item => item.image)
    ),
    service.cta?.mobileImage,
    service.cta?.backgroundImage,
    service.seo?.ogImage,
  ];

  return [
    ...new Set(
      ids.filter(Boolean).map(String)
    ),
  ];
};

export const resolveServiceSlug = (title, slug) => {
  const resolvedSlug = slug || generateSlug(title);

  if (
    !resolvedSlug ||
    resolvedSlug.length > 150 ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(resolvedSlug)
  ) {
    throw new ApiError(
      400,
      "Unable to generate a valid service slug"
    );
  }

  return resolvedSlug;
};

const NESTED_FIELDS = new Set([
  "banner",
  "overview",
  "highlights",
  "options",
  "process",
  "faqSettings",
  "applications",
  "benefits",
  "gallery",
  "cta",
  "seo",
]);

export const buildServiceUpdateFields = (data) => {
  const fields = {};

  for (const [key, value] of Object.entries(data)) {
    if (NESTED_FIELDS.has(key)) {
      for (const [nestedKey, nestedValue] of Object.entries(value)) {
        fields[`${key}.${nestedKey}`] = nestedValue;
      }
    } else {
      fields[key] = value;
    }
  }

  return fields;
};

export const mergeServiceData = (existing, updates) => {
  const merged = { ...existing };

  for (const [key, value] of Object.entries(updates)) {
    if (NESTED_FIELDS.has(key)) {
      merged[key] = {
        ...existing[key],
        ...value,
      };
    } else {
      merged[key] = value;
    }
  }

  return merged;
};

export const validateServiceForPublishing = (service) => {
  const errors = [];

  if (!service.title?.trim()) {
    errors.push({
      field: "title",
      message: "Service title is required",
    });
  }

  if (!service.shortDescription?.trim()) {
    errors.push({
      field: "shortDescription",
      message: "Short description is required",
    });
  }

  if (!service.thumbnail) {
    errors.push({
      field: "thumbnail",
      message: "Service thumbnail is required",
    });
  }

  if (service.banner?.isVisible) {
    if (!service.banner.image) {
      errors.push({
        field: "banner.image",
        message: "Banner image is required",
      });
    }

    if (!service.banner.heading?.trim()) {
      errors.push({
        field: "banner.heading",
        message: "Banner heading is required",
      });
    }
  }

  if (service.overview?.isVisible) {
    if (!service.overview.description?.trim()) {
      errors.push({
        field: "overview.description",
        message: "Service overview is required",
      });
    }
  }

  if (errors.length) {
    throw new ApiError(
      400,
      "Service is not ready for publishing",
      errors
    );
  }
};
