import { useState } from "react";

import { useForm, useWatch } from "react-hook-form";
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

import { ImageUpload } from "@/shared/components/media/ImageUpload";

import { FormField } from "@/shared/components/FormField";

import { FilterSelect } from "@/shared/components/FilterSelect";

import { SubmitButton } from "@/shared/components/SubmitButton";

import { useNotification } from "@/shared/components/notifications/useNotification";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { mediaApi } from "../api/mediaApi";

import { MEDIA_FOLDERS } from "../constants/media.constants";

import { mediaUploadSchema } from "../schemas/media.schema";

import { validateImages } from "../utils/validateImage";

const DEFAULT_VALUES = {
  title: "",
  altText: "",
  folder: "general",
};

export function MediaUploadDialog({
  open,
  onOpenChange,
  onSuccess,
}) {
  const [files, setFiles] = useState([]);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const notification = useNotification();

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(mediaUploadSchema),
    defaultValues: DEFAULT_VALUES,
  });

  const folder = useWatch({ control, name: "folder" });

  const closeDialog = () => {
    setFiles([]);
    setProgress(0);
    setError("");
    reset(DEFAULT_VALUES);
    onOpenChange(false);
  };

  const handleProgress = (event) => {
    if (event.total) {
      setProgress(
        Math.round((event.loaded / event.total) * 100)
      );
    }
  };

  const onSubmit = async (data) => {
    setError("");

    const validationError = validateImages(files);

    if (validationError) {
      setError(validationError);
      return;
    }

    setProgress(0);

    try {
      if (files.length === 1) {
        await mediaApi.upload(
          files[0],
          data,
          handleProgress
        );
      } else {
        await mediaApi.uploadMultiple(
          files,
          data,
          handleProgress
        );
      }

      notification.success(
        "Upload successful",
        `${files.length} image(s) uploaded successfully.`
      );

      closeDialog();
      onSuccess?.();
    } catch (error) {
      setError(getErrorMessage(error));
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (isSubmitting) return;

        if (!value) closeDialog();
        else onOpenChange(true);
      }}
    >
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Upload Images</DialogTitle>

          <DialogDescription>
            Upload images to the website media library.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <ImageUpload
            files={files}
            onChange={setFiles}
            disabled={isSubmitting}
          />

          <FormField
            label="Folder"
            required
            error={errors.folder?.message}
          >
            <FilterSelect
              value={folder}
              options={MEDIA_FOLDERS}
              disabled={isSubmitting}
              className="sm:w-full"
              onChange={(value) =>
                setValue("folder", value, {
                  shouldValidate: true,
                })
              }
            />
          </FormField>

          <FormField
            label="Title"
            htmlFor="media-title"
            error={errors.title?.message}
          >
            <Input
              id="media-title"
              placeholder="Image title"
              disabled={isSubmitting}
              {...register("title")}
            />
          </FormField>

          <FormField
            label="Alt Text"
            htmlFor="media-alt"
            description="Describe the image for accessibility."
            error={errors.altText?.message}
          >
            <Input
              id="media-alt"
              placeholder="Describe the image"
              disabled={isSubmitting}
              {...register("altText")}
            />
          </FormField>

          {files.length > 1 && (
            <p className="text-xs text-muted-foreground">
              Title and alt text will apply to all selected
              images. You can edit them individually after
              upload.
            </p>
          )}

          {isSubmitting && (
            <div className="space-y-2">
              <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full bg-teal-600 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p
                role="status"
                className="text-xs text-muted-foreground"
              >
                {progress === 100
                  ? "Processing images on server..."
                  : `Uploading ${progress}%`}
              </p>
            </div>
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
              disabled={isSubmitting}
              onClick={closeDialog}
            >
              Cancel
            </Button>

            <SubmitButton
              loading={isSubmitting}
              disabled={!files.length}
              loadingText="Uploading..."
            >
              Upload Images
            </SubmitButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
