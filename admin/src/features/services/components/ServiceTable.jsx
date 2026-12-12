import { Pencil, Trash2, ImageOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

import { DataTable } from "@/shared/components/DataTable";
import { StatusBadge } from "@/shared/components/StatusBadge";

export function ServiceTable({
  services,
  disabled,
  onEdit,
  onDelete,
  onFeaturedChange,
  onStatusChange,
}) {
  const columns = [
    {
      key: "title",
      header: "Service",
      render: (service) => (
        <div className="flex items-center gap-3">
          <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-slate-100">
            {service.thumbnail?.url ? (
              <img
                src={service.thumbnail.url}
                alt={
                  service.thumbnail.altText || service.title
                }
                className="size-full object-cover"
                loading="lazy"
              />
            ) : (
              <ImageOff className="size-5 text-slate-400" />
            )}
          </div>

          <div>
            <p className="font-medium">{service.title}</p>

            <p className="text-xs text-muted-foreground">
              {service.slug}
            </p>
          </div>
        </div>
      ),
    },

    {
      key: "status",
      header: "Status",
      render: (service) => (
        <StatusBadge status={service.status} />
      ),
    },

    {
      key: "featured",
      header: "Featured",
      render: (service) => (
        <Switch
          checked={service.isFeatured}
          disabled={disabled}
          aria-label={`Feature ${service.title}`}
          onCheckedChange={(checked) =>
            onFeaturedChange(service, checked)
          }
        />
      ),
    },

    {
      key: "order",
      header: "Order",
      render: (service) => service.order,
    },

    {
      key: "actions",
      header: "Actions",
      render: (service) => (
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            disabled={disabled}
            onClick={() =>
              onStatusChange(
                service,
                service.status === "published"
                  ? "draft"
                  : "published"
              )
            }
          >
            {service.status === "published"
              ? "Unpublish"
              : "Publish"}
          </Button>

          <Button
            size="icon"
            variant="ghost"
            aria-label={`Edit ${service.title}`}
            disabled={disabled}
            onClick={() => onEdit(service._id)}
          >
            <Pencil className="size-4" />
          </Button>

          <Button
            size="icon"
            variant="ghost"
            aria-label={`Delete ${service.title}`}
            disabled={
              disabled || service.status === "published"
            }
            onClick={() => onDelete(service)}
          >
            <Trash2 className="size-4 text-red-600" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={services.items}
      loading={services.loading}
      error={services.error}
      onRetry={services.refetch}
      emptyTitle="No services found"
      emptyDescription="Create a service or change your filters."
    />
  );
}
