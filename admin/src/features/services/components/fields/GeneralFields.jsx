import { useFormContext, useWatch } from "react-hook-form";

import { Button } from "@/components/ui/button";

import { TextField } from "@/features/sections/components/fields/TextField";
import { ImageField } from "@/features/sections/components/fields/ImageField";

import { generateSlug } from "@/shared/utils/generateSlug";

export function GeneralFields({ disabled }) {
  const { control, setValue } = useFormContext();

  const title = useWatch({
    control,
    name: "title",
  });

  const slug = useWatch({
    control,
    name: "slug",
  });

  return (
    <div className="space-y-5">
      <TextField
        name="title"
        label="Service Title"
        required
        disabled={disabled}
      />

      <TextField
        name="slug"
        label="Service Slug"
        required
        disabled={disabled}
      />

      <Button
        type="button"
        variant="outline"
        disabled={disabled || !title}
        onClick={() =>
          setValue("slug", generateSlug(title), {
            shouldDirty: true,
            shouldValidate: true,
          })
        }
      >
        Generate Slug
      </Button>

      <p className="text-sm text-muted-foreground">
        Public URL: /services/{slug}
      </p>

      <TextField
        name="shortDescription"
        label="Short Description"
        multiline
        disabled={disabled}
      />

      <ImageField
        name="thumbnail"
        label="Service Thumbnail"
        folder="services"
        disabled={disabled}
      />
    </div>
  );
}
