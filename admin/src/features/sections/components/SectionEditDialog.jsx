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

import { SectionForm } from "./SectionForm";

import { sectionApi } from "../api/sectionApi";

export function SectionEditDialog({
  sectionId,
  focusField,
  onClose,
  onSuccess,
}) {
  const notification = useNotification();

  const [saving, setSaving] = useState(false);

  const fetchSection = useCallback(
    (signal) => sectionApi.getById(sectionId, signal),
    [sectionId]
  );

  const {
    data: section,
    loading,
    error,
    refetch,
  } = useFetch(fetchSection);

  const handleUpdate = async (data) => {
    setSaving(true);

    try {
      await sectionApi.update(sectionId, data);

      notification.success("Section updated successfully");

      onClose();
      onSuccess?.();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog
      open
      onOpenChange={(value) => {
        if (!value && !saving) {
          onClose();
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
            Edit {section?.name || "Section"}
          </DialogTitle>

          <DialogDescription>
            Manage structured website section content.
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <LoadingState />
        ) : error || !section ? (
          <ErrorState
            message={error || "Section not found"}
            onRetry={refetch}
          />
        ) : (
          <SectionForm
            section={section}
            focusField={focusField}
            onSubmit={handleUpdate}
            onCancel={onClose}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
