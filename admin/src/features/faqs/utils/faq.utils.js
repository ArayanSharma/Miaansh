import { FAQ_DEFAULT_VALUES } from "../constants/faq.constants";

export function normalizeFaqValues(faq) {
  if (!faq) {
    return { ...FAQ_DEFAULT_VALUES };
  }

  return {
    question: faq.question || "",
    answer: faq.answer || "",
    scope: faq.scope || "general",

    service:
      faq.scope === "service"
        ? typeof faq.service === "string"
          ? faq.service
          : faq.service?._id || null
        : null,

    status: faq.status || "inactive",
    isFeatured: Boolean(faq.isFeatured),

    order: faq.order ?? 0,
  };
}

export function buildFaqPayload(values) {
  return {
    ...values,

    service:
      values.scope === "service" ? values.service : null,
  };
}

export function getFaqScopeLabel(faq) {
  if (faq.scope === "general") {
    return "General";
  }

  return faq.service?.title || "Service Specific";
}
