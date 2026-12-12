import { ApiError } from "../../common/utils/ApiError.js";
import { sectionSchemaRegistry } from "./schemas/index.js";

const IMAGE_KEYS = new Set(["image", "secondaryImage", "backgroundImage"]);
const BLOCKED_KEYS = new Set(["__proto__", "constructor", "prototype"]);

const isPlainObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value) && Object.getPrototypeOf(value) === Object.prototype;

export const validateSectionContent = (type, content) => {
  const schema = sectionSchemaRegistry[type];
  if (!schema) throw new ApiError(400, "Unsupported section type");

  const result = schema.safeParse(content);
  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({ field: ["content", ...issue.path].join("."), message: issue.message }));
    throw new ApiError(400, "Section content validation failed", errors);
  }
  return result.data;
};

export const mergeSectionContent = (existing, updates) => {
  const result = { ...existing };
  for (const [key, value] of Object.entries(updates)) {
    if (BLOCKED_KEYS.has(key)) throw new ApiError(400, "Invalid content key");
    if (isPlainObject(value)) result[key] = mergeSectionContent(isPlainObject(result[key]) ? result[key] : {}, value);
    else result[key] = value;
  }
  return result;
};

export const extractMediaRefs = (content) => {
  const ids = new Set();
  const traverse = (value) => {
    if (Array.isArray(value)) { value.forEach(traverse); return; }
    if (!isPlainObject(value)) return;

    for (const [key, item] of Object.entries(value)) {
      if (IMAGE_KEYS.has(key) && typeof item === "string") ids.add(item);
      else if (key === "images" && Array.isArray(item)) item.forEach((id) => { if (typeof id === "string") ids.add(id); });
      else traverse(item);
    }
  };
  traverse(content);
  return [...ids];
};

export const resolveContentMedia = (content, mediaMap) => {
  if (Array.isArray(content)) return content.map((item) => resolveContentMedia(item, mediaMap));
  if (!isPlainObject(content)) return content;

  return Object.fromEntries(Object.entries(content).map(([key, value]) => {
    if (IMAGE_KEYS.has(key)) return [key, value ? mediaMap.get(String(value)) ?? null : null];
    if (key === "images" && Array.isArray(value)) return [key, value.map((id) => mediaMap.get(String(id))).filter(Boolean)];
    return [key, resolveContentMedia(value, mediaMap)];
  }));
};
