import { ApiError } from "../../common/utils/ApiError.js";
import { SETTINGS_SCHEMA_REGISTRY } from "./settings.validator.js";

export const validateSettingsGroup = (group, payload) => {
  const schema = SETTINGS_SCHEMA_REGISTRY[group];

  if (!schema) throw new ApiError(400, "Invalid settings group");

  const result = schema.safeParse(payload);

  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));

    throw new ApiError(400, "Settings validation failed", errors);
  }

  return result.data;
};

export const buildSettingsUpdateFields = (group, data) => {
  const fields = {};

  const walk = (value, path) => {
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      for (const [key, item] of Object.entries(value)) {
        walk(item, `${path}.${key}`);
      }
      return;
    }

    fields[path] = value;
  };

  walk(data, group);
  return fields;
};

export const extractSettingsMediaRefs = (settings) => {
  const ids = [
    settings.branding?.logo,
    settings.branding?.footerLogo,
    settings.branding?.favicon,
    settings.seo?.ogImage,
  ];

  return [...new Set(ids.filter(Boolean).map((id) => id.toString()))];
};

export const mergeSettingsGroup = (existing, group, payload) => {
  const merged = {
    ...existing,
    [group]: {
      ...existing[group],
      ...payload,
    },
  };

  if (group === "configuration" && payload.announcement) {
    merged.configuration.announcement = {
      ...existing.configuration?.announcement,
      ...payload.announcement,
    };
  }

  return merged;
};

export const validateSettingsConsistency = (settings) => {
  const configuration = settings.configuration || {};
  const announcement = configuration.announcement || {};

  if (announcement.isVisible && !announcement.message?.trim()) {
    throw new ApiError(400, "Announcement message is required");
  }

  if (configuration.maintenanceMode && !configuration.maintenanceMessage?.trim()) {
    throw new ApiError(400, "Maintenance message is required");
  }
};
