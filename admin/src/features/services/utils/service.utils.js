import { SERVICE_DEFAULT_VALUES } from "../constants/service.constants";

export function getId(value) {
  if (!value) return null;

  return typeof value === "string"
    ? value
    : value._id || null;
}

function normalizeValue(template, value, key) {
  const mediaKeys = [
    "thumbnail",
    "image",
    "mobileImage",
    "secondaryImage",
    "backgroundImage",
    "ogImage",
  ];

  if (mediaKeys.includes(key)) {
    return getId(value);
  }

  if (key === "images" || key === "relatedServices") {
    return (value || []).map(getId).filter(Boolean);
  }

  if (key === "items") {
    return (value || []).map((item) => ({
      title: item.title || "",
      description: item.description || "",
      icon: item.icon || "CheckCircle",
      image: getId(item.image),
      isVisible: item.isVisible !== false,
      href: item.href || "",
      linkLabel: item.linkLabel || "",
    }));
  }

  if (key === "buttons") {
    return (value || []).map((button) => ({
      label: button.label,
      href: button.href,
      variant: button.variant || "primary",
      target: button.target || "_self",
    }));
  }

  if (
    template &&
    typeof template === "object" &&
    !Array.isArray(template)
  ) {
    return Object.fromEntries(
      Object.entries(template).map(([childKey, child]) => [
        childKey,
        normalizeValue(child, value?.[childKey], childKey),
      ])
    );
  }

  return value ?? template;
}

export function normalizeServiceValues(service) {
  return normalizeValue(
    SERVICE_DEFAULT_VALUES,
    service || {}
  );
}

export function buildServicePayload(values) {
  const { status: _status, ...payload } = values;

  return payload;
}
