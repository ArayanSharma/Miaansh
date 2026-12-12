import { Settings } from "./settings.model.js";
import { SETTINGS_KEY, SETTINGS_GROUPS } from "./settings.constants.js";
import { ApiError } from "../../common/utils/ApiError.js";
import { validateMediaReferences } from "../media/media.reference.js";
import {
  validateSettingsGroup,
  buildSettingsUpdateFields,
  extractSettingsMediaRefs,
  mergeSettingsGroup,
  validateSettingsConsistency,
} from "./settings.utils.js";

const MEDIA_FIELDS = "url altText width height format";

const populateSettingsMedia = (query) => {
  return query
    .populate("branding.logo", MEDIA_FIELDS)
    .populate("branding.footerLogo", MEDIA_FIELDS)
    .populate("branding.favicon", MEDIA_FIELDS)
    .populate("seo.ogImage", MEDIA_FIELDS);
};

const getSettingsDocument = async () => {
  const settings = await Settings.findOne({ key: SETTINGS_KEY }).lean();

  if (!settings) throw new ApiError(503, "Website settings are not initialized");
  return settings;
};

export const getAdminSettings = async () => {
  const settings = await populateSettingsMedia(Settings.findOne({ key: SETTINGS_KEY }))
    .populate("updatedBy", "name")
    .lean();

  if (!settings) throw new ApiError(503, "Website settings are not initialized");
  return settings;
};

export const getSettingsGroup = async (group) => {
  const settings = await getAdminSettings();

  if (!Object.values(SETTINGS_GROUPS).includes(group)) {
    throw new ApiError(400, "Invalid settings group");
  }

  return settings[group];
};

export const updateSettingsGroup = async (group, payload, adminId) => {
  const data = validateSettingsGroup(group, payload);
  const existing = await getSettingsDocument();
  const merged = mergeSettingsGroup(existing, group, data);

  validateSettingsConsistency(merged);

  const mediaRefs = extractSettingsMediaRefs(merged);
  await validateMediaReferences(mediaRefs);

  const updateFields = buildSettingsUpdateFields(group, data);
  updateFields.mediaRefs = mediaRefs;
  updateFields.updatedBy = adminId;

  if (
    group === SETTINGS_GROUPS.LEGAL &&
    Object.entries(data).some(([key, value]) => existing.legal?.[key] !== value)
  ) {
    updateFields["legal.lastUpdatedAt"] = new Date();
  }

  const updated = await Settings.findOneAndUpdate(
    { key: SETTINGS_KEY, revision: existing.revision },
    { $set: updateFields, $inc: { revision: 1 } },
    { new: true, runValidators: true }
  );

  if (!updated) {
    throw new ApiError(409, "Settings were modified. Refresh and try again.");
  }

  return getSettingsGroup(group);
};

export const getPublicSettings = async () => {
  const settings = await populateSettingsMedia(
    Settings.findOne({ key: SETTINGS_KEY })
  )
    .select(`
      general branding contact office social header footer seo configuration updatedAt -_id
    `)
    .lean();

  if (!settings) throw new ApiError(503, "Website settings are unavailable");

  if (settings.footer?.quickLinks) {
    settings.footer.quickLinks = settings.footer.quickLinks
      .filter((link) => link.isVisible)
      .sort((a, b) => a.order - b.order);
  }

  if (!settings.configuration?.announcement?.isVisible) {
    if (settings.configuration) delete settings.configuration.announcement;
  }

  return settings;
};

export const getPublicLegalSettings = async () => {
  const settings = await Settings.findOne({ key: SETTINGS_KEY })
    .select("legal -_id")
    .lean();

  if (!settings) throw new ApiError(503, "Legal information is unavailable");
  return settings.legal;
};
