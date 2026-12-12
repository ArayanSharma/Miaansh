export function getMediaId(media) {
  if (!media) return null;

  return typeof media === "string"
    ? media
    : media._id || null;
}

export function normalizeProfileValues(admin) {
  return {
    name: admin?.name || "",
    email: admin?.email || "",
    avatar: getMediaId(admin?.avatar),
  };
}

export function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("") || "A";
}

export function getAvatarUrl(avatar) {
  if (!avatar || typeof avatar !== "object") {
    return typeof avatar === "string" ? avatar : "";
  }

  return avatar.url || "";
}
