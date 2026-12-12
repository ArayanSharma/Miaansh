import { Controller, useFormContext } from "react-hook-form";

import { Button } from "@/components/ui/button";

import { TextField } from "@/features/sections/components/fields/TextField";
import { ImageField } from "@/features/sections/components/fields/ImageField";

import { VisibilityField } from "./VisibilityField";

export function GalleryFields({ disabled }) {
  const { control } = useFormContext();

  return (
    <div className="space-y-5">
      <VisibilityField
        name="gallery.isVisible"
        disabled={disabled}
      />

      <TextField
        name="gallery.heading"
        label="Gallery Heading"
        disabled={disabled}
      />

      <Controller
        name="gallery.images"
        control={control}
        render={({ field, fieldState }) => (
          <div className="space-y-4">
            {(field.value || []).map((id, index) => (
              <div
                key={index}
                className="space-y-2 rounded-lg border p-3"
              >
                <ImageField
                  name={`gallery.images.${index}`}
                  label={`Gallery Image ${index + 1}`}
                  folder="services"
                  disabled={disabled}
                />

                <Button
                  type="button"
                  variant="outline"
                  disabled={disabled}
                  onClick={() =>
                    field.onChange(
                      field.value.filter(
                        (_, i) => i !== index
                      )
                    )
                  }
                >
                  Remove Image
                </Button>
              </div>
            ))}

            {fieldState.error?.message && (
              <p
                role="alert"
                className="text-sm text-red-600"
              >
                {fieldState.error.message}
              </p>
            )}

            <Button
              type="button"
              variant="outline"
              disabled={
                disabled || field.value.length >= 20
              }
              onClick={() =>
                field.onChange([...field.value, null])
              }
            >
              Add Gallery Image
            </Button>
          </div>
        )}
      />
    </div>
  );
}
