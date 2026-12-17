import { useState, useCallback, useRef } from "react";

import { useNavigate } from "react-router-dom";

import { Plus, ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { PageHeader } from "@/shared/components/PageHeader";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { TablePagination } from "@/shared/components/TablePagination";

import { useFetch } from "@/shared/hooks/useFetch";
import { usePagination } from "@/shared/hooks/usePagination";
import { useNotification } from "@/shared/components/notifications/useNotification";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";
import { ROUTES } from "@/shared/constants/routes.constants";

import { categoryApi } from "../api/categoryApi";
import { CategoryForm } from "../components/CategoryForm";
import { CategoryTable } from "../components/CategoryTable";

export default function GalleryCategoriesPage() {
  const navigate = useNavigate();
  const notification = useNotification();

  const pagination = usePagination();

  const { page, limit } = pagination;

  const [editor, setEditor] = useState(null);
  const [saving, setSaving] = useState(false);

  const [action, setAction] = useState(null);
  const [actionError, setActionError] = useState("");
  const [mutating, setMutating] = useState(false);

  const lock = useRef(false);

  const fetchCategories = useCallback(
    (signal) =>
      categoryApi.getAll({ page, limit }, signal),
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

        await categoryApi.update(
          editor.category._id,
          payload
        );
      } else {
        await categoryApi.create(values);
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

  const handleConfirm = async () => {
    if (!action || lock.current) return;

    lock.current = true;
    setMutating(true);
    setActionError("");

    try {
      if (action.type === "delete") {
        await categoryApi.remove(action.category._id);
      } else {
        await categoryApi.updateStatus(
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
      setMutating(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Gallery Categories"
        description="Manage gallery categories and public filters."
      >
        <Button
          variant="outline"
          onClick={() => navigate(ROUTES.GALLERY)}
        >
          <ArrowLeft className="size-4" />
          Back to Gallery
        </Button>

        <Button
          onClick={() => setEditor({ category: null })}
        >
          <Plus className="size-4" />
          Add Category
        </Button>
      </PageHeader>

      <CategoryTable
        categories={categories}
        loading={loading}
        error={error}
        onRetry={refetch}
        disabled={mutating || saving}
        onEdit={(category) => setEditor({ category })}
        onDelete={(category) =>
          openAction({
            type: "delete",
            category,
          })
        }
        onStatusChange={(category, status) =>
          openAction({
            type: "status",
            category,
            status,
          })
        }
      />

      {data?.pagination && (
        <TablePagination
          pagination={data.pagination}
          onPageChange={pagination.changePage}
          onLimitChange={pagination.changeLimit}
          disabled={loading || mutating}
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
              Configure gallery category information.
            </DialogDescription>
          </DialogHeader>

          {editor && (
            <CategoryForm
              key={editor.category?._id || "create"}
              category={editor.category}
              onSubmit={handleSave}
              onCancel={() => setEditor(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(action)}
        onOpenChange={(open) => {
          if (!open && !mutating) setAction(null);
        }}
        title={
          action?.type === "delete"
            ? "Delete Category?"
            : "Change Category Visibility?"
        }
        description={
          action?.type === "delete"
            ? "Categories referenced by gallery records cannot be deleted."
            : "Deactivating a category hides its images from the public gallery."
        }
        confirmLabel={
          action?.type === "delete" ? "Delete" : "Confirm"
        }
        variant={
          action?.type === "delete"
            ? "destructive"
            : "default"
        }
        loading={mutating}
        error={actionError}
        onConfirm={handleConfirm}
      />
    </div>
  );
}
