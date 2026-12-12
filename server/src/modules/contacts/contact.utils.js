import crypto from "node:crypto";

export const generateContactReference = () => {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const random = crypto.randomBytes(8).toString("hex").toUpperCase();
  return `MAC-${date}-${random}`;
};

export const escapeRegex = (value = "") => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

export const getContactSort = (sort) => {
  const options = {
    newest: { createdAt: -1, _id: -1 },
    oldest: { createdAt: 1, _id: 1 },
  };

  return options[sort] || options.newest;
};

export const buildContactFilter = (query) => {
  const {
    search,
    status,
    source,
    isRead,
    isArchived = false,
    fromDate,
    toDate,
  } = query;

  const filter = { isArchived };

  if (status) filter.status = status;
  if (source) filter.source = source;
  if (isRead !== undefined) filter.isRead = isRead;

  if (search) {
    const regex = new RegExp(escapeRegex(search), "i");
    filter.$or = [
      { referenceNumber: regex },
      { name: regex },
      { email: regex },
      { phone: regex },
      { subject: regex },
      { message: regex },
    ];
  }

  if (fromDate || toDate) {
    filter.createdAt = {};
    const offset = 330 * 60 * 1000;

    if (fromDate) filter.createdAt.$gte = new Date(fromDate.getTime() - offset);

    if (toDate) {
      filter.createdAt.$lt = new Date(toDate.getTime() + 86400000 - offset);
    }
  }

  return filter;
};

export const escapeCsvValue = (value) => {
  let text = String(value ?? "");

  if (/^[\s\uFEFF]*[=+\-@]/.test(text) || /^[\t\r\n]/.test(text)) {
    text = `'${text}`;
  }

  return `"${text.replace(/"/g, '""')}"`;
};

export const generateContactCsv = (items) => {
  const headers = [
    "Reference Number",
    "Name",
    "Email",
    "Phone",
    "Subject",
    "Message",
    "Status",
    "Source",
    "Read",
    "Archived",
    "Created At",
  ];

  const rows = items.map((item) => [
    item.referenceNumber,
    item.name,
    item.email,
    item.phone,
    item.subject,
    item.message,
    item.status,
    item.source,
    item.isRead ? "Yes" : "No",
    item.isArchived ? "Yes" : "No",
    new Date(item.createdAt).toISOString(),
  ]);

  return [headers, ...rows]
    .map((row) => row.map(escapeCsvValue).join(","))
    .join("\r\n");
};

export const getTodayStart = () => {
  const offset = 19800000;

  return new Date(
    Math.floor((Date.now() + offset) / 86400000) * 86400000 - offset
  );
};
