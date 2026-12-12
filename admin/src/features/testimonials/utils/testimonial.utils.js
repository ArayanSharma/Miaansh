import { TESTIMONIAL_DEFAULT_VALUES } from "../constants/testimonial.constants";

export function normalizeTestimonialValues(testimonial) {
  if (!testimonial) {
    return { ...TESTIMONIAL_DEFAULT_VALUES };
  }

  return {
    name: testimonial.name || "",

    designation: testimonial.designation || "",

    company: testimonial.company || "",

    avatar:
      typeof testimonial.avatar === "string"
        ? testimonial.avatar
        : testimonial.avatar?._id || null,

    coverImage:
      typeof testimonial.coverImage === "string"
        ? testimonial.coverImage
        : testimonial.coverImage?._id || null,

    message: testimonial.message || "",

    rating: testimonial.rating ?? null,

    order: testimonial.order ?? 0,
  };
}

export function getCustomerInitials(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("") || "U"
  );
}
