import { Eye, Mail, MailOpen } from "lucide-react";
import { Link, generatePath } from "react-router-dom";

import { Button } from "@/components/ui/button";

import { DataTable } from "@/shared/components/DataTable";

import { ROUTES } from "@/shared/constants/routes.constants";

import { formatDateTime } from "@/shared/utils/formatDate";

import { EnquiryStatusBadge } from "./EnquiryStatusBadge";

import {
  getServiceTitle,
  getSourceLabel,
} from "../utils/enquiry.utils";

export function EnquiryTable({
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
          <p
            className={
              row.isRead ? "font-normal" : "font-semibold"
            }
          >
            {row.name}
          </p>

          <p className="text-xs text-muted-foreground">
            {row.email}
          </p>

          <p className="text-xs text-muted-foreground">
            {row.phone}
          </p>
        </div>
      ),
    },

    {
      key: "service",
      header: "Service",
      render: (row) => getServiceTitle(row),
    },

    {
      key: "source",
      header: "Source",
      render: (row) => getSourceLabel(row.source),
    },

    {
      key: "status",
      header: "Status",
      render: (row) => (
        <EnquiryStatusBadge status={row.status} />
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
            to={generatePath(ROUTES.ENQUIRY_DETAILS, {
              id: row._id,
            })}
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
      emptyTitle="No enquiries found"
      emptyDescription="New customer enquiries will appear here."
    />
  );
}
