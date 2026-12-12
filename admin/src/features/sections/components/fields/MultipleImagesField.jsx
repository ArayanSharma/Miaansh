import { useState } from "react";

import { useFormContext } from "react-hook-form";

import { Images, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

import { MediaPicker } from "@/shared/components/media/MediaPicker";

import { MediaSelectField } from "@/shared/components/media/MediaSelectField";

export function MultipleImagesField({
  name,
  label,
  maxSelection = 5,
  disabled,
}) {
  const [open, setOpen] = useState(false);

  const { watch, setValue } = useFormContext();

  const images = watch(name) || [];

  const updateImages = (ids) => {
    setValue(name, ids, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  return (
    <div className="space-y-3">
      <Label>{label}</Label>

      <div className="grid gap-3 sm:grid-cols-2">
        {images.map((id, index) => (
          <div
            key={id}
            className="space-y-2 rounded-lg border p-3"
          >
            <MediaSelectField
              value={id}
              disabled={disabled}
              onChange={(nextId) => {
                if (!nextId) {
                  updateImages(
                    images.filter((_, i) => i !== index)
                  );

                  return;
                }

                if (
                  nextId !== id &&
                  images.includes(nextId)
                )
                  return;

                updateImages(
                  images.map((item, i) =>
                    i === index ? nextId : item
                  )
                );
              }}
            />

            <Button
              type="button"
              variant="ghost"
              disabled={disabled}
              onClick={() =>
                updateImages(
                  images.filter((_, i) => i !== index)
                )
              }
            >
              <X className="size-4" />
              Remove Image
            </Button>
          </div>
        ))}
      </div>

      <Button
        type="button"
        variant="outline"
        disabled={disabled}
        onClick={() => setOpen(true)}
      >
        <Images className="size-4" />
        Select Images ({images.length}/{maxSelection})
      </Button>

      <MediaPicker
        open={open}
        onOpenChange={setOpen}
        multiple
        value={images}
        maxSelection={maxSelection}
        initialFolder="pages"
        onSelect={updateImages}
      />
    </div>
  );
}
