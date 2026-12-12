import { useCallback, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { useFetch } from "@/shared/hooks/useFetch";

import { LoadingState } from "@/shared/components/LoadingState";

import { ErrorState } from "@/shared/components/ErrorState";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { BannerForm } from "./BannerForm";

import { bannerApi } from "../api/bannerApi";

export function BannerFormDialog({
  bannerId,
  onClose,
  onSuccess,
}) {
  const isEdit = Boolean(bannerId);

  const notification = useNotification();

  const [saving, setSaving] = useState(false);

  const fetchBanner = useCallback(
    (signal) => bannerApi.getById(bannerId, signal),
    [bannerId]
  );

  const {
    data: banner,
    loading,
    error,
    refetch,
  } = useFetch(fetchBanner, {
    enabled: isEdit,
  });

  const handleSubmit = async (data) => {
    setSaving(true);

    try {
      if (isEdit) {
        await bannerApi.update(bannerId, data);
      } else {
        await bannerApi.create(data);
      }

      notification.success(
        isEdit
          ? "Banner updated successfully"
          : "Banner created successfully"
      );

      onClose();
      onSuccess?.();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !saving) {
          if (window.confirm("Close banner editor?")) {
            onClose();
          }
        }
      }}
    >
      <DialogContent
        className="max-h-[90dvh] overflow-y-auto sm:max-w-3xl"
        onInteractOutside={(event) =>
          event.preventDefault()
        }
        onEscapeKeyDown={(event) => event.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Edit Banner" : "Create Banner"}
          </DialogTitle>

          <DialogDescription>
            Manage banner content, images and scheduling.
          </DialogDescription>
        </DialogHeader>

        {isEdit && loading ? (
          <LoadingState />
        ) : isEdit && (error || !banner) ? (
          <ErrorState
            message={error || "Banner not found"}
            onRetry={refetch}
          />
        ) : (
          <BannerForm
            key={bannerId || "create"}
            banner={isEdit ? banner : null}
            onSubmit={handleSubmit}
            onCancel={onClose}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
