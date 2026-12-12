import { Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

import { DataTable } from "@/shared/components/DataTable";
import { StatusBadge } from "@/shared/components/StatusBadge";

export function CategoryTable({
  categories,
  loading,
  error,
  onRetry,
  disabled,
  onEdit,
  onDelete,
  onStatusChange,
}) {
  const columns = [
    {
      key: "name",
      header: "Category",
      render: (category) => (
        <div>
          <p className="font-medium">{category.name}</p>

          <p className="text-xs text-muted-foreground">
            {category.slug}
          </p>

          {category.categoryKey && (
            <p className="text-xs text-muted-foreground">
              Default category
            </p>
          )}
        </div>
      ),
    },

    {
      key: "order",
      header: "Order",
      render: (category) => category.order,
    },

    {
      key: "status",
      header: "Status",
      render: (category) => (
        <StatusBadge status={category.status} />
      ),
    },

    {
      key: "visibility",
      header: "Visibility",
      render: (category) => (
        <Switch
          checked={category.status === "active"}
          disabled={disabled}
          aria-label={`Toggle ${category.name}`}
          onCheckedChange={(checked) =>
            onStatusChange(
              category,
              checked ? "active" : "inactive"
            )
          }
        />
      ),
    },

    {
      key: "actions",
      header: "Actions",
      render: (category) => (
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Edit category"
            disabled={disabled}
            onClick={() => onEdit(category)}
          >
            <Pencil className="size-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            aria-label="Delete category"
            disabled={
              disabled ||
              Boolean(category.categoryKey) ||
              category.status === "active"
            }
            onClick={() => onDelete(category)}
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
      data={categories}
      loading={loading}
      error={error}
      onRetry={onRetry}
      emptyTitle="No categories found"
    />
  );
}
