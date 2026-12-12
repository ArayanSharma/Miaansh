import {
  Controller,
  useFormContext,
} from "react-hook-form";

import { Label } from "@/components/ui/label";

import { MediaSelectField } from "@/shared/components/media/MediaSelectField";

export function ImageField({
  name,
  label,
  folder = "pages",
  disabled,
}) {
  const { control } = useFormContext();

  return (
    <div className="space-y-2">
      <Label>{label}</Label>

      <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
          <MediaSelectField
            value={field.value || null}
            onChange={field.onChange}
            initialFolder={folder}
            disabled={disabled}
            error={fieldState.error?.message}
          />
        )}
      />
    </div>
  );
}
