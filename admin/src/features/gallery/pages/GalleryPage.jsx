import { useState, useCallback, useRef } from "react";

import { useNavigate } from "react-router-dom";

import { Plus, Images, FolderOpen } from "lucide-react";

import { Button } from "@/components/ui/button";

import { PageHeader } from "@/shared/components/PageHeader";
import { TablePagination } from "@/shared/components/TablePagination";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { ErrorState } from "@/shared/components/ErrorState";

import { ROUTES } from "@/shared/constants/routes.constants";

import { useFetch } from "@/shared/hooks/useFetch";
import { useNotification } from "@/shared/components/notifications/useNotification";
import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { galleryApi } from "../api/galleryApi";
import { categoryApi } from "../categories/api/categoryApi";

import { useGallery } from "../hooks/useGallery";

import { GalleryFilters } from "../components/GalleryFilters";
import { GalleryGrid } from "../components/GalleryGrid";
import { GalleryFormDialog } from "../components/GalleryFormDialog";
import { GalleryPreview } from "../components/GalleryPreview";
import { BulkGalleryDialog } from "../components/BulkGalleryDialog";

export default function GalleryPage() {
  const navigate = useNavigate();
  const notification = useNotification();

  const gallery = useGallery();

  const [editor, setEditor] = useState(null);
  const [bulkOpen, setBulkOpen] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(null);

  const [deleteItem, setDeleteItem] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  const [mutating, setMutating] = useState(false);

  const mutationLock = useRef(false);

  const fetchCategories = useCallback(
    (signal) => categoryApi.getAll({ limit: 100 }, signal),
    []
  );

  const categoryQuery = useFetch(fetchCategories);

  const categories = Array.isArray(categoryQuery.data)
    ? categoryQuery.data
    : categoryQuery.data?.items || [];

  const handleSave = async (values) => {
    if (editor?.item) {
      const { status: _status, ...payload } = values;

      await galleryApi.update(editor.item._id, payload);
    } else {
      await galleryApi.create(values);
    }

    notification.success(
      editor?.item
        ? "Gallery image updated"
        : "Gallery image added"
    );

    setEditor(null);
    gallery.refetch();
  };

  const handleBulkSave = async (values) => {
    await galleryApi.createBulk(values);

    notification.success("Gallery images added");

    gallery.refetch();
  };

  const mutate = async (operation, message) => {
    if (mutationLock.current) return;

    mutationLock.current = true;
    setMutating(true);

    try {
      await operation();

      notification.success(message);
      gallery.refetch();
    } catch (error) {
      notification.error(getErrorMessage(error));
    } finally {
      mutationLock.current = false;
      setMutating(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteItem || mutationLock.current) return;

    mutationLock.current = true;
    setMutating(true);
    setDeleteError("");

    try {
      await galleryApi.remove(deleteItem._id);

      notification.success("Gallery record deleted");

      setDeleteItem(null);

      if (
        gallery.items.length === 1 &&
        gallery.pagination.page > 1
      ) {
        gallery.changePage(gallery.pagination.page - 1);
      } else {
        gallery.refetch();
      }
    } catch (error) {
      setDeleteError(getErrorMessage(error));
    } finally {
      mutationLock.current = false;
      setMutating(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Gallery Management"
        description="Manage aviation photographs and categories."
      >
        <Button
          variant="outline"
          onClick={() =>
            navigate(ROUTES.GALLERY_CATEGORIES)
          }
        >
          <FolderOpen className="size-4" />
          Categories
        </Button>

        <Button
          variant="outline"
          disabled={
            categoryQuery.loading ||
            Boolean(categoryQuery.error)
          }
          onClick={() => setBulkOpen(true)}
        >
          <Images className="size-4" />
          Bulk Add
        </Button>

        <Button
          disabled={
            categoryQuery.loading ||
            Boolean(categoryQuery.error)
          }
          onClick={() => setEditor({ item: null })}
        >
          <Plus className="size-4" />
          Add Image
        </Button>
      </PageHeader>

      {categoryQuery.error && (
        <ErrorState
          message={categoryQuery.error}
          onRetry={categoryQuery.refetch}
        />
      )}

      <GalleryFilters
        gallery={gallery}
        categories={categories}
      />

      <GalleryGrid
        gallery={gallery}
        disabled={mutating || categoryQuery.loading}
        onCreate={() => setEditor({ item: null })}
        onPreview={(item) =>
          setPreviewIndex(
            gallery.items.findIndex(
              (record) => record._id === item._id
            )
          )
        }
        onEdit={(item) => setEditor({ item })}
        onDelete={(item) => {
          setDeleteError("");
          setDeleteItem(item);
        }}
        onStatusChange={(item, status) =>
          mutate(
            () =>
              galleryApi.updateStatus(item._id, status),
            "Gallery status updated"
          )
        }
        onFeaturedChange={(item, isFeatured) =>
          mutate(
            () =>
              galleryApi.updateFeatured(
                item._id,
                isFeatured
              ),
            "Featured status updated"
          )
        }
      />

      {!gallery.error && (
        <TablePagination
          pagination={gallery.pagination}
          onPageChange={gallery.changePage}
          onLimitChange={gallery.changeLimit}
          disabled={gallery.loading || mutating}
        />
      )}

      <GalleryFormDialog
        open={Boolean(editor)}
        item={editor?.item}
        categories={categories}
        onClose={() => setEditor(null)}
        onSave={handleSave}
      />

      <BulkGalleryDialog
        open={bulkOpen}
        categories={categories}
        onClose={() => setBulkOpen(false)}
        onSave={handleBulkSave}
      />

      <GalleryPreview
        items={gallery.items}
        index={previewIndex}
        onIndexChange={setPreviewIndex}
        onClose={() => setPreviewIndex(null)}
      />

      <ConfirmDialog
        open={Boolean(deleteItem)}
        onOpenChange={(open) => {
          if (!open && !mutating) {
            setDeleteItem(null);
          }
        }}
        title="Delete Gallery Image?"
        description="This removes the gallery record. The original Media Library image will be retained."
        confirmLabel="Delete"
        loading={mutating}
        error={deleteError}
        onConfirm={handleDelete}
      />
    </div>
  );
}
