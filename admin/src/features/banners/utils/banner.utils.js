import { BANNER_DEFAULT_VALUES } from "../constants/banner.constants";

export function getMediaId(value) {
  if (!value) return null;

  return typeof value === "string"
    ? value
    : value._id || null;
}

export function toLocalDateTime(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const offset = date.getTimezoneOffset();

  return new Date(date.getTime() - offset * 60_000)
    .toISOString()
    .slice(0, 16);
}

export function normalizeBannerValues(banner) {
  if (!banner) {
    return structuredClone(BANNER_DEFAULT_VALUES);
  }

  return {
    name: banner.name || "",

    placement: banner.placement || "home-hero",

    heading: banner.heading || "",

    subheading: banner.subheading || "",

    description: banner.description || "",

    desktopImage: getMediaId(banner.desktopImage),

    mobileImage: getMediaId(banner.mobileImage),
    foregroundImage: getMediaId(banner.foregroundImage),

    buttons: banner.buttons || [],

    status: banner.status || "inactive",

    order: banner.order ?? 0,

    startDate: toLocalDateTime(banner.startDate),

    endDate: toLocalDateTime(banner.endDate),
  };
}

export function buildBannerPayload(data) {
  return {
    ...data,

    startDate: data.startDate
      ? new Date(data.startDate).toISOString()
      : null,

    endDate: data.endDate
      ? new Date(data.endDate).toISOString()
      : null,
  };
}

export function getBannerDisplayStatus(
  banner,
  now = new Date()
) {
  if (banner.status !== "active") {
    return "inactive";
  }

  if (banner.endDate && new Date(banner.endDate) <= now) {
    return "expired";
  }

  if (
    banner.startDate &&
    new Date(banner.startDate) > now
  ) {
    return "scheduled";
  }

  return "active";
}

export function getBannerPlacementLabel(placement) {
  return placement === "home-hero"
    ? "Home Hero"
    : "Promotional";
}
