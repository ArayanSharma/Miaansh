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

import { SubmitButton } from "@/shared/components/SubmitButton";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { pageApi } from "../api/pageApi";

import { PAGE_STATUS } from "../constants/page.constants";

export function PageStatusDialog({
  page,
  onClose,
  onSuccess,
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const notification = useNotification();

  const isPublished = page.status === PAGE_STATUS.PUBLISHED;

  const nextStatus = isPublished
    ? PAGE_STATUS.DRAFT
    : PAGE_STATUS.PUBLISHED;

  const action = isPublished ? "Unpublish" : "Publish";

  const handleConfirm = async (event) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    try {
      await pageApi.updateStatus(page._id, nextStatus);

      notification.success(
        isPublished
          ? "Page unpublished successfully"
          : "Page published successfully"
      );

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
      onOpenChange={(value) => {
        if (!value && !loading) onClose();
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{action} Page?</AlertDialogTitle>

          <AlertDialogDescription>
            {isPublished
              ? `Unpublishing "${page.title}" will make this page unavailable through the public page API.`
              : `Publishing "${page.title}" will make this page available through the public page API.`}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {isPublished && page.pageKey === "home" && (
          <p className="rounded-md bg-amber-50 p-3 text-sm text-amber-800">
            Warning: Unpublishing the Home page may make the
            website homepage unavailable.
          </p>
        )}

        <form onSubmit={handleConfirm} className="space-y-4">
          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

          <AlertDialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={loading}
              onClick={onClose}
            >
              Cancel
            </Button>

            <SubmitButton
              loading={loading}
              loadingText="Updating..."
            >
              {action} Page
            </SubmitButton>
          </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog>
  );
}
