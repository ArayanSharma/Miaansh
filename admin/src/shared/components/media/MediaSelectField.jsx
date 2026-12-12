import { useState, useCallback } from "react";

import { Images, ImageIcon, X } from "lucide-react";

import { Button } from "@/components/ui/button";

import { MediaPicker } from "./MediaPicker";

import { useFetch } from "@/shared/hooks/useFetch";

import { mediaApi } from "@/features/media/api/mediaApi";

export function MediaSelectField({
  value = null,
  onChange,
  initialFolder = "all",
  disabled = false,
  error,
}) {
  const [pickerOpen, setPickerOpen] = useState(false);

  const fetchImage = useCallback(
    (signal) => mediaApi.getById(value, signal),
    [value]
  );

  const {
    data: image,
    loading,
    error: imageError,
  } = useFetch(fetchImage, {
    enabled: Boolean(value),
  });

  return (
    <div className="space-y-3">
      <div className="flex min-h-36 items-center justify-center overflow-hidden rounded-lg border bg-slate-50">
        {!value ? (
          <div className="space-y-2 p-6 text-center">
            <ImageIcon className="mx-auto size-9 text-slate-400" />

            <p className="text-sm text-muted-foreground">
              No image selected
            </p>
          </div>
        ) : loading ? (
          <p className="text-sm text-muted-foreground">
            Loading image...
          </p>
        ) : imageError ? (
          <p className="p-4 text-sm text-red-600">
            Unable to load selected image.
          </p>
        ) : image?._id === value ? (
          <img
            src={image.url}
            alt={image.altText || image.originalName}
            className="max-h-64 w-full object-contain"
          />
        ) : null}
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={disabled}
          onClick={() => setPickerOpen(true)}
        >
          <Images className="size-4" />

          {value ? "Change Image" : "Select Image"}
        </Button>

        {value && (
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            className="text-red-600"
            onClick={() => onChange(null)}
          >
            <X className="size-4" />
            Remove
          </Button>
        )}
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <MediaPicker
        open={pickerOpen}
        onOpenChange={setPickerOpen}
        value={value}
        initialFolder={initialFolder}
        onSelect={onChange}
      />
    </div>
  );
}
