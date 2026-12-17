import { useState, useCallback, useRef } from "react";

import { useNavigate } from "react-router-dom";

import {
  Plus,
  ArrowLeft,
  Pencil,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { PageHeader } from "@/shared/components/PageHeader";
import { DataTable } from "@/shared/components/DataTable";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { TablePagination } from "@/shared/components/TablePagination";

import { useFetch } from "@/shared/hooks/useFetch";
import { usePagination } from "@/shared/hooks/usePagination";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";
import { ROUTES } from "@/shared/constants/routes.constants";

import { blogCategoryApi } from "../api/categoryApi";
import { BlogCategoryForm } from "../components/BlogCategoryForm";

export default function BlogCategoriesPage() {
  const navigate = useNavigate();
  const notification = useNotification();

  const pagination = usePagination();

  const { page, limit } = pagination;

  const [editor, setEditor] = useState(null);
  const [action, setAction] = useState(null);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");

  const lock = useRef(false);

  const fetchCategories = useCallback(
    (signal) =>
      blogCategoryApi.getAll({ page, limit }, signal),
    [page, limit]
  );

  const { data, loading, error, refetch } =
    useFetch(fetchCategories);

  const categories = Array.isArray(data)
    ? data
    : data?.items || [];

  const handleSave = async (values) => {
    setSaving(true);

    try {
      if (editor?.category) {
        const { status: _status, ...payload } = values;

        await blogCategoryApi.update(
          editor.category._id,
          payload
        );
      } else {
        await blogCategoryApi.create(values);
      }

      notification.success("Category saved");

      setEditor(null);
      refetch();
    } finally {
      setSaving(false);
    }
  };

  const openAction = (value) => {
    setActionError("");
    setAction(value);
  };

  const confirmAction = async () => {
    if (!action || lock.current) return;

    lock.current = true;
    setSaving(true);
    setActionError("");

    try {
      if (action.type === "delete") {
        await blogCategoryApi.remove(action.category._id);
      } else {
        await blogCategoryApi.updateStatus(
          action.category._id,
          action.status
        );
      }

      notification.success("Category updated");

      setAction(null);

      if (
        action.type === "delete" &&
        categories.length === 1 &&
        page > 1
      ) {
        pagination.changePage(page - 1);
      } else {
        refetch();
      }
    } catch (error) {
      setActionError(getErrorMessage(error));
    } finally {
      lock.current = false;
      setSaving(false);
    }
  };

  const columns = [
    {
      key: "name",
      header: "Category",
      render: (category) => category.name,
    },
    {
      key: "slug",
      header: "Slug",
    },
    {
      key: "order",
      header: "Order",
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
          disabled={saving}
          aria-label={`Toggle ${category.name}`}
          onCheckedChange={(checked) =>
            openAction({
              type: "status",
              category,
              status: checked ? "active" : "inactive",
            })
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
            disabled={saving}
            aria-label="Edit category"
            onClick={() => setEditor({ category })}
          >
            <Pencil className="size-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            disabled={saving || category.status === "active"}
            aria-label="Delete category"
            onClick={() =>
              openAction({
                type: "delete",
                category,
              })
            }
          >
            <Trash2 className="size-4 text-red-600" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Blog Categories"
        description="Manage article categories."
      >
        <Button
          variant="outline"
          onClick={() => navigate(ROUTES.BLOGS)}
        >
          <ArrowLeft className="size-4" />
          Back to Blogs
        </Button>

        <Button
          disabled={saving}
          onClick={() => setEditor({ category: null })}
        >
          <Plus className="size-4" />
          Add Category
        </Button>
      </PageHeader>

      <DataTable
        columns={columns}
        data={categories}
        loading={loading}
        error={error}
        onRetry={refetch}
        emptyTitle="No blog categories found"
      />

      {data?.pagination && (
        <TablePagination
          pagination={data.pagination}
          onPageChange={pagination.changePage}
          onLimitChange={pagination.changeLimit}
          disabled={loading || saving}
        />
      )}

      <Dialog
        open={Boolean(editor)}
        onOpenChange={(open) => {
          if (!open && !saving) setEditor(null);
        }}
      >
        <DialogContent className="max-h-[90dvh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editor?.category
                ? "Edit Category"
                : "Create Category"}
            </DialogTitle>

            <DialogDescription>
              Manage blog category information.
            </DialogDescription>
          </DialogHeader>

          {editor && (
            <BlogCategoryForm
              key={editor.category?._id || "create"}
              category={editor.category}
              onSave={handleSave}
              onCancel={() => setEditor(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(action)}
        onOpenChange={(open) => {
          if (!open && !saving) setAction(null);
        }}
        title={
          action?.type === "delete"
            ? "Delete Category?"
            : "Change Category Visibility?"
        }
        description={
          action?.type === "delete"
            ? "Categories referenced by articles cannot be deleted."
            : "Inactive categories and their articles will be hidden from the public website."
        }
        confirmLabel={
          action?.type === "delete" ? "Delete" : "Confirm"
        }
        loading={saving}
        error={actionError}
        onConfirm={confirmAction}
      />
    </div>
  );
}
