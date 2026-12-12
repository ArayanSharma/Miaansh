export const TESTIMONIAL_STATUS = Object.freeze({
  ACTIVE: "active",
  INACTIVE: "inactive",
});

export const TESTIMONIAL_STATUS_OPTIONS = [
  { label: "All Status", value: "all" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
];

export const TESTIMONIAL_FEATURED_OPTIONS = [
  { label: "All Testimonials", value: "all" },
  { label: "Featured", value: "true" },
  { label: "Not Featured", value: "false" },
];

export const TESTIMONIAL_DEFAULT_VALUES = {
  name: "",
  designation: "",
  company: "",
  avatar: null,
  coverImage: null,
  message: "",
  rating: null,
  order: 0,
};
