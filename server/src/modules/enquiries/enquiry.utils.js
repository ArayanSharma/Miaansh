import crypto from "node:crypto";
import { ENQUIRY_STATUS } from "./enquiry.constants.js";

export const generateReferenceNumber = () => {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const random = crypto.randomBytes(8).toString("hex").toUpperCase();
  return `MA-${date}-${random}`;
};

export const escapeRegex = (value = "") => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

export const getEnquirySort = (sort) => {
  const options = {
    newest: { createdAt: -1, _id: -1 },
    oldest: { createdAt: 1, _id: 1 },
    "travel-date": { travelDate: 1, _id: 1 },
  };

  return options[sort] || options.newest;
};

export const buildEnquiryFilter = (query) => {
  const {
    search,
    status,
    service,
    source,
    isRead,
    isArchived = false,
    fromDate,
    toDate,
  } = query;

  const filter = { isArchived };

  if (status) filter.status = status;
  if (service) filter.service = service;
  if (source) filter.source = source;
  if (isRead !== undefined) filter.isRead = isRead;

  if (search) {
    const regex = new RegExp(escapeRegex(search), "i");
    filter.$or = [
      { referenceNumber: regex },
      { name: regex },
      { email: regex },
      { phone: regex },
      { serviceTitle: regex },
      { departure: regex },
      { destination: regex },
    ];
  }

  if (fromDate || toDate) {
    filter.createdAt = {};
    const offset = 330 * 60 * 1000;

    if (fromDate) {
      filter.createdAt.$gte = new Date(fromDate.getTime() - offset);
    }

    if (toDate) {
      filter.createdAt.$lt = new Date(
        toDate.getTime() + 24 * 60 * 60 * 1000 - offset
      );
    }
  }

  return filter;
};

export const isTerminalStatus = (status) => {
  return [
    ENQUIRY_STATUS.CONVERTED,
    ENQUIRY_STATUS.CLOSED,
  ].includes(status);
};

export const escapeCsvValue = (value) => {
  let text = String(value ?? "");

  if (/^[\s\uFEFF]*[=+\-@]/.test(text) || /^[\t\r\n]/.test(text)) {
    text = `'${text}`;
  }

  return `"${text.replace(/"/g, '""')}"`;
};

const formatDate = (date) => date ? new Date(date).toISOString().slice(0, 10) : "";

export const generateEnquiryCsv = (items) => {
  const headers = [
    "Reference Number",
    "Name",
    "Email",
    "Phone",
    "Company",
    "Service",
    "Departure",
    "Destination",
    "Trip Type",
    "Travel Date",
    "Return Date",
    "Passengers",
    "Status",
    "Source",
    "Message",
    "Created At",
  ];

  const rows = items.map((item) => [
    item.referenceNumber,
    item.name,
    item.email,
    item.phone,
    item.company,
    item.serviceTitle,
    item.departure,
    item.destination,
    item.tripType,
    formatDate(item.travelDate),
    formatDate(item.returnDate),
    item.passengers,
    item.status,
    item.source,
    item.message,
    new Date(item.createdAt).toISOString(),
  ]);

  return [headers, ...rows]
    .map((row) => row.map(escapeCsvValue).join(","))
    .join("\r\n");
};
