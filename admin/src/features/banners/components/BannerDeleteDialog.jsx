import { useState } from "react";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { bannerApi } from "../api/bannerApi";

export function BannerDeleteDialog({
  banner,
  onClose,
  onSuccess,
}) {
  const notification = useNotification();

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleDelete = async () => {
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      await bannerApi.remove(banner._id);

      notification.success("Banner deleted successfully");

      onClose();
      onSuccess?.();
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AlertDialog
      open
      onOpenChange={(open) => {
        if (!open && !loading) onClose();
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Delete Banner?
          </AlertDialogTitle>

          <AlertDialogDescription>
            Are you sure you want to delete &quot;{banner.name}
            &quot;? This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <p className="text-sm text-muted-foreground">
          Associated media files will remain in the Media
          Library.
        </p>

        {banner.status === "active" && (
          <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
            This banner is enabled. Deactivate it first if
            required by the backend.
          </p>
        )}

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <AlertDialogFooter>
          <Button
            variant="outline"
            disabled={loading}
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            variant="destructive"
            disabled={loading}
            onClick={handleDelete}
          >
            {loading ? "Deleting..." : "Delete Banner"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
