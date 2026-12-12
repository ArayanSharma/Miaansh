const IMAGE_FIELDS = new Set([
  "image",
  "secondaryImage",
  "backgroundImage",
]);

function getMediaId(value) {
  if (!value) return null;

  return typeof value === "string"
    ? value
    : value._id || null;
}

export function normalizeSectionContent(content) {
  if (Array.isArray(content)) {
    return content.map(normalizeSectionContent);
  }

  if (!content || typeof content !== "object") {
    return content;
  }

  return Object.fromEntries(
    Object.entries(content).map(([key, value]) => {
      if (IMAGE_FIELDS.has(key)) {
        return [key, getMediaId(value)];
      }

      if (key === "images") {
        return [
          key,
          Array.isArray(value)
            ? value.map(getMediaId).filter(Boolean)
            : [],
        ];
      }

      return [key, normalizeSectionContent(value)];
    })
  );
}

export function sortSections(sections = []) {
  return [...sections].sort((a, b) => a.order - b.order);
}

export function moveSection(sections, from, to) {
  if (
    from < 0 ||
    to < 0 ||
    from >= sections.length ||
    to >= sections.length
  ) {
    return sections;
  }

  const next = [...sections];

  const [item] = next.splice(from, 1);

  next.splice(to, 0, item);

  return next;
}
