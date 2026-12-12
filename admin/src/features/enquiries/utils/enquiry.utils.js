import {
  ENQUIRY_STATUS_OPTIONS,
  ENQUIRY_SOURCE_OPTIONS,
} from "../constants/enquiry.constants";

export function getStatusLabel(status) {
  return (
    ENQUIRY_STATUS_OPTIONS.find(
      (item) => item.value === status
    )?.label ||
    status ||
    "—"
  );
}

export function getSourceLabel(source) {
  return (
    ENQUIRY_SOURCE_OPTIONS.find(
      (item) => item.value === source
    )?.label ||
    source ||
    "—"
  );
}

export function getServiceTitle(enquiry) {
  return (
    enquiry.serviceTitle ||
    enquiry.service?.title ||
    "Not specified"
  );
}

export function getTripTypeLabel(type) {
  const labels = {
    "one-way": "One Way",
    "round-trip": "Round Trip",
    "multi-city": "Multi City",
    "not-decided": "Not Decided",
  };

  return labels[type] || "Not specified";
}

export function getDisplayValue(value) {
  return value === null ||
    value === undefined ||
    value === ""
    ? "Not provided"
    : value;
}
