import {
  GALLERY_DEFAULT_VALUES,
  CATEGORY_DEFAULT_VALUES,
} from "../constants/gallery.constants";

export function getId(value) {
  if (!value) return null;

  return typeof value === "string"
    ? value
    : value._id || null;
}

export function normalizeGalleryValues(item) {
  return {
    ...GALLERY_DEFAULT_VALUES,

    title: item?.title || "",
    description: item?.description || "",
    image: getId(item?.image),
    category: getId(item?.category) || "",
    altText: item?.altText || "",
    location: item?.location || "",
    eventDate: item?.eventDate?.slice(0, 10) || "",
    status: item?.status || "inactive",
    isFeatured: item?.isFeatured ?? false,
    order: item?.order ?? 0,
  };
}

export function normalizeCategoryValues(category) {
  return {
    ...CATEGORY_DEFAULT_VALUES,

    name: category?.name || "",
    slug: category?.slug || "",
    description: category?.description || "",
    coverImage: getId(category?.coverImage),
    icon: category?.icon ?? null,
    status: category?.status || "active",
    order: category?.order ?? 0,
  };
}

export function buildGalleryPayload(values) {
  return {
    ...values,
    eventDate: values.eventDate
      ? new Date(
          `${values.eventDate}T00:00:00.000Z`
        ).toISOString()
      : null,
  };
}
