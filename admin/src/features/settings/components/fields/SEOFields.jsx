import { Controller, useFormContext } from
  "react-hook-form";

import { Input } from "@/components/ui/input";
import { FormField } from "@/shared/components/FormField";

import { TextField } from
  "@/features/sections/components/fields/TextField";

import { BooleanField } from
  "@/features/sections/components/fields/BooleanField";

import { ImageField } from
  "@/features/sections/components/fields/ImageField";

export function SEOFields({ disabled }) {
  const {
    control,
    watch,
    formState: { errors },
  } = useFormContext();

  const metaTitle = watch("metaTitle") || "";
  const metaDescription = watch("metaDescription") || "";

  return (
    <div className="space-y-5">

      <TextField
        name="metaTitle"
        label="Global Meta Title"
        disabled={disabled}
      />

      <p className="text-xs text-muted-foreground">
        {metaTitle.length} characters.
        Recommended around 50–60.
      </p>

      <TextField
        name="metaDescription"
        label="Global Meta Description"
        multiline
        disabled={disabled}
      />

      <p className="text-xs text-muted-foreground">
        {metaDescription.length} characters.
        Recommended around 150–160.
      </p>

      <Controller
        name="keywords"
        control={control}
        render={({ field }) => (
          <FormField
            label="Keywords"
            description="Separate keywords using commas."
            error={errors.keywords?.message}
          >
            <Input
              key={JSON.stringify(field.value)}
              defaultValue={
                (field.value || []).join(", ")
              }
              disabled={disabled}
              onBlur={(event) => {
                const keywords = [
                  ...new Set(
                    event.target.value
                      .split(",")
                      .map((item) => item.trim())
                      .filter(Boolean)
                  ),
                ];

                field.onChange(keywords);
                field.onBlur();
              }}
            />
          </FormField>
        )}
      />

      <ImageField
        name="ogImage"
        label="Default Social Sharing Image"
        folder="settings"
        disabled={disabled}
      />

      <BooleanField
        name="noIndex"
        label="Discourage Search Engine Indexing"
        description="Enable only when the website should not be indexed."
        disabled={disabled}
      />

    </div>
  );
}
