import {
  SETTINGS_DEFAULT_VALUES,
} from "../constants/settings.constants";

const MEDIA_FIELDS = new Set([
  "logo",
  "footerLogo",
  "favicon",
  "ogImage",
]);

export function getMediaId(value) {
  if (!value) return null;

  return typeof value === "string"
    ? value
    : value._id || null;
}

function normalizeObject(template, source = {}) {
  return Object.fromEntries(
    Object.entries(template).map(([key, fallback]) => {
      const value = source?.[key];

      if (MEDIA_FIELDS.has(key)) {
        return [key, getMediaId(value)];
      }

      if (Array.isArray(fallback)) {
        return [
          key,
          Array.isArray(value) ? value : [],
        ];
      }

      if (
        fallback &&
        typeof fallback === "object"
      ) {
        return [
          key,
          normalizeObject(fallback, value),
        ];
      }

      return [key, value ?? fallback];
    })
  );
}

export function normalizeSettingsGroup(group, data) {
  const template = SETTINGS_DEFAULT_VALUES[group];

  if (!template) {
    throw new Error("Invalid settings group");
  }

  const values = normalizeObject(template, data);

  if (group === "contact") {
    values.phones = values.phones.map((item) => ({
      label: item.label || "",
      number: item.number || "",
    }));

    values.emails = values.emails.map((item) => ({
      label: item.label || "",
      email: item.email || "",
    }));
  }

  if (group === "footer") {
    values.quickLinks = values.quickLinks.map(
      (item, index) => ({
        label: item.label || "",
        href: item.href || "/",
        target: item.target || "_self",
        isVisible: item.isVisible ?? true,
        order: item.order ?? index,
      })
    );
  }

  return values;
}
