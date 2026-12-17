import { useState } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { FormField } from "@/shared/components/FormField";
import { SubmitButton } from "@/shared/components/SubmitButton";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { mediaApi } from "../api/mediaApi";
import { mediaEditSchema } from "../schemas/media.schema";

export function MediaEditDialog({
  item,
  onClose,
  onSuccess,
}) {
  const [error, setError] = useState("");

  const [archiving, setArchiving] = useState(false);
  const notification = useNotification();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(mediaEditSchema),

    defaultValues: {
      title: item.title || "",
      altText: item.altText || "",
    },
  });

  const archive = async () => {
    if (!window.confirm("Archive this unused image? This will delete the stored file.")) return;
    setArchiving(true);
    try {
      await mediaApi.archive(item._id);
      notification.success("Image archived");
      onClose();
      onSuccess?.();
    } catch (error) {
      setError(getErrorMessage(error));
      setArchiving(false);
    }
  };

  const onSubmit = async (data) => {
    if (archiving) return;
    setError("");

    try {
      await mediaApi.update(item._id, data);

      notification.success("Image details updated");

      onClose();
      onSuccess?.();
    } catch (error) {
      setError(getErrorMessage(error));
    }
  };

  return (
    <Dialog
      open
      onOpenChange={(value) => {
        if (!value && !isSubmitting && !archiving) onClose();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Image Details</DialogTitle>

          <DialogDescription>
            Update the image title and alternative text.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <img
            src={item.url}
            alt={item.altText || item.originalName}
            className="h-40 w-full rounded-lg bg-slate-100 object-contain"
          />

          <FormField
            label="Title"
            htmlFor="edit-title"
            error={errors.title?.message}
          >
            <Input
              id="edit-title"
              disabled={isSubmitting || archiving}
              {...register("title")}
            />
          </FormField>

          <FormField
            label="Alt Text"
            htmlFor="edit-alt"
            error={errors.altText?.message}
          >
            <Input
              id="edit-alt"
              disabled={isSubmitting || archiving}
              {...register("altText")}
            />
          </FormField>

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" disabled={isSubmitting || archiving} onClick={archive}>
              {archiving ? "Archiving…" : "Archive image"}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting || archiving}
              onClick={onClose}
            >
              Cancel
            </Button>

            <SubmitButton loading={isSubmitting} disabled={archiving}>
              Save Changes
            </SubmitButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
