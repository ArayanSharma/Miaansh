import {
  useFormContext,
  useWatch,
  Controller,
} from "react-hook-form";

import { Button } from "@/components/ui/button";

import { TextField } from "@/features/sections/components/fields/TextField";

import { FormField } from "@/shared/components/FormField";
import { generateSlug } from "@/shared/utils/generateSlug";

import { BlogEditor } from "./BlogEditor";

import { calculateReadingTime } from "../utils/blog.utils";

export function BlogBasicFields({ disabled }) {
  const {
    control,
    setValue,
    formState: { errors },
  } = useFormContext();

  const title = useWatch({ control, name: "title" });
  const content = useWatch({ control, name: "content" });

  return (
    <div className="space-y-5">
      <TextField
        name="title"
        label="Blog Title"
        required
        disabled={disabled}
      />

      <TextField
        name="slug"
        label="URL Slug"
        required
        disabled={disabled}
      />

      <Button
        type="button"
        variant="outline"
        disabled={!title || disabled}
        onClick={() =>
          setValue("slug", generateSlug(title), {
            shouldDirty: true,
            shouldValidate: true,
          })
        }
      >
        Generate Slug
      </Button>

      <TextField
        name="excerpt"
        label="Short Description"
        multiline
        disabled={disabled}
      />

      <FormField
        label="Article Content"
        error={errors.content?.message}
      >
        <Controller
          name="content"
          control={control}
          render={({ field }) => (
            <BlogEditor
              value={field.value}
              onChange={field.onChange}
              disabled={disabled}
            />
          )}
        />
      </FormField>

      <p className="text-sm text-muted-foreground">
        Estimated reading time:{" "}
        {calculateReadingTime(content)} min
      </p>
    </div>
  );
}
