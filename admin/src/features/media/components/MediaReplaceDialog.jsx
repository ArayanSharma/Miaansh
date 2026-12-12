import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import { ImageUpload } from "@/shared/components/media/ImageUpload";

import { SubmitButton } from "@/shared/components/SubmitButton";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { mediaApi } from "../api/mediaApi";

export function MediaReplaceDialog({
  item,
  onClose,
  onSuccess,
}) {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);

  const notification = useNotification();

  const handleReplace = async (event) => {
    event.preventDefault();

    if (!files.length || loading) return;

    setLoading(true);
    setError("");
    setProgress(0);

    try {
      await mediaApi.replace(
        item._id,
        files[0],
        (event) => {
          if (event.total) {
            setProgress(
              Math.round((event.loaded / event.total) * 100)
            );
          }
        }
      );

      notification.success("Image replaced successfully");

      onClose();
      onSuccess?.();
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open
      onOpenChange={(value) => {
        if (!value && !loading) onClose();
      }}
    >
      <DialogContent className="max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Replace Image</DialogTitle>

          <DialogDescription>
            Replace the existing image without changing its
            media ID.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleReplace} className="space-y-4">
          <img
            src={item.url}
            alt={item.altText || item.originalName}
            className="h-32 w-full rounded-lg bg-slate-100 object-contain"
          />

          <p className="rounded-md bg-amber-50 p-3 text-sm text-amber-800">
            All website content referencing this media
            record will use the replacement image.
          </p>

          <ImageUpload
            files={files}
            onChange={setFiles}
            multiple={false}
            maxFiles={1}
            disabled={loading}
          />

          {loading && (
            <p
              role="status"
              className="text-sm text-muted-foreground"
            >
              {progress === 100
                ? "Processing replacement..."
                : `Uploading ${progress}%`}
            </p>
          )}

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

          <DialogFooter>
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
              disabled={!files.length}
              loadingText="Replacing..."
            >
              Replace Image
            </SubmitButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
