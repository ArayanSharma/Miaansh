import {
  CONTACT_STATUS_OPTIONS,
  CONTACT_SOURCE_OPTIONS,
} from "../constants/contact.constants";

export function getContactStatusLabel(status) {
  return CONTACT_STATUS_OPTIONS.find(
    (item) => item.value === status
  )?.label || status || "Unknown";
}

export function getContactSourceLabel(source) {
  return CONTACT_SOURCE_OPTIONS.find(
    (item) => item.value === source
  )?.label || source || "Unknown";
}

export function canArchiveContact(contact) {
  return (
    contact.status === "closed" &&
    !contact.isArchived
  );
}

export function getDisplayValue(value) {
  return value === null ||
    value === undefined ||
    value === ""
      ? "Not provided"
      : value;
}
