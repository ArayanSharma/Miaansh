import { Eye, Mail, MailOpen } from "lucide-react";
import { Link, generatePath } from "react-router-dom";

import { Button } from "@/components/ui/button";

import { DataTable } from "@/shared/components/DataTable";

import { ROUTES } from "@/shared/constants/routes.constants";

import { formatDateTime } from "@/shared/utils/formatDate";

import { ContactStatusBadge } from "./ContactStatusBadge";

import {
  getContactSourceLabel,
} from "../utils/contact.utils";

export function ContactTable({
  items,
  loading,
  error,
  onRetry,
}) {
  const columns = [
    {
      key: "referenceNumber",
      header: "Reference",
      render: (row) => (
        <div className="flex items-center gap-2">

          {row.isRead ? (
            <MailOpen className="size-4 text-muted-foreground" />
          ) : (
            <Mail className="size-4 text-blue-600" />
          )}

          <span className="font-medium">
            {row.referenceNumber}
          </span>

        </div>
      ),
    },

    {
      key: "customer",
      header: "Customer",
      render: (row) => (
        <div className="space-y-1">

          <p className={
            row.isRead ? "font-normal" : "font-semibold"
          }>
            {row.name}
          </p>

          <p className="text-xs text-muted-foreground">
            {row.email}
          </p>

          <p className="text-xs text-muted-foreground">
            {row.phone || "—"}
          </p>

        </div>
      ),
    },

    {
      key: "subject",
      header: "Subject",
      render: (row) => (
        <div className="max-w-64 space-y-1">

          <p className="truncate font-medium">
            {row.subject}
          </p>

          <p className="truncate text-xs text-muted-foreground">
            {row.message}
          </p>

        </div>
      ),
    },

    {
      key: "source",
      header: "Source",
      render: (row) =>
        getContactSourceLabel(row.source),
    },

    {
      key: "status",
      header: "Status",
      render: (row) => (
        <ContactStatusBadge status={row.status} />
      ),
    },

    {
      key: "createdAt",
      header: "Received At",
      render: (row) => formatDateTime(row.createdAt),
    },

    {
      key: "actions",
      header: "Action",
      render: (row) => (
        <Button variant="outline" size="sm" asChild>

          <Link
            to={generatePath(
              ROUTES.CONTACT_DETAILS,
              { id: row._id }
            )}
          >
            <Eye className="size-4" />
            View
          </Link>

        </Button>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={items}
      loading={loading}
      error={error}
      onRetry={onRetry}
      emptyTitle="No contact messages found"
      emptyDescription="Messages submitted through the website will appear here."
    />
  );
}
