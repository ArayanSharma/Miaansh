import { Badge } from "@/components/ui/badge";

import { DataTable } from "@/shared/components/DataTable";

import { formatDate } from "@/shared/utils/formatDate";

import { PageActions } from "./PageActions";

import { getPagePath } from "../utils/page.utils";

export function PageTable({ pages, onStatusChange }) {
  const columns = [
    {
      key: "title",
      header: "Page Name",

      render: (page) => (
        <div className="space-y-1">
          <p className="font-medium">{page.title}</p>

          <p className="text-xs text-muted-foreground">
            {getPagePath(page)}
          </p>
        </div>
      ),
    },

    {
      key: "status",
      header: "Status",

      render: (page) => (
        <Badge
          variant="secondary"
          className={
            page.status === "published"
              ? "bg-green-100 text-green-700"
              : "bg-slate-100 text-slate-600"
          }
        >
          {page.status === "published"
            ? "Published"
            : "Draft"}
        </Badge>
      ),
    },

    {
      key: "showInNavigation",
      header: "Navigation",

      render: (page) => (
        <span className="text-sm">
          {page.showInNavigation ? "Visible" : "Hidden"}
        </span>
      ),
    },

    {
      key: "order",
      header: "Order",
    },

    {
      key: "updatedAt",
      header: "Last Updated",

      render: (page) => formatDate(page.updatedAt),
    },

    {
      key: "actions",
      header: "Actions",

      render: (page) => (
        <PageActions
          page={page}
          onStatusChange={onStatusChange}
        />
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={pages.items}
      loading={pages.loading}
      error={pages.error}
      onRetry={pages.refetch}
      emptyTitle="No pages found"
    />
  );
}
