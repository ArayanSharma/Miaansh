import {
  Controller,
  useFormContext,
  useWatch,
} from "react-hook-form";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { TextField } from "@/features/sections/components/fields/TextField";

import { ImageField } from "@/features/sections/components/fields/ImageField";

export function BlogSeoFields({ disabled }) {
  const { control } = useFormContext();

  const metaTitle = useWatch({
    control,
    name: "seo.metaTitle",
  });

  const metaDescription = useWatch({
    control,
    name: "seo.metaDescription",
  });

  const slug = useWatch({
    control,
    name: "slug",
  });

  return (
    <div className="space-y-5">
      <TextField
        name="seo.metaTitle"
        label="Meta Title"
        disabled={disabled}
      />

      <p className="text-xs text-muted-foreground">
        {metaTitle?.length || 0}/70 characters
      </p>

      <TextField
        name="seo.metaDescription"
        label="Meta Description"
        multiline
        disabled={disabled}
      />

      <p className="text-xs text-muted-foreground">
        {metaDescription?.length || 0}/170 characters
      </p>

      <Controller
        name="seo.keywords"
        control={control}
        render={({ field }) => (
          <div className="space-y-2">
            <Label htmlFor="seo-keywords">
              Keywords — one per line
            </Label>

            <Textarea
              key="seo-keywords"
              id="seo-keywords"
              defaultValue={field.value.join("\n")}
              disabled={disabled}
              onBlur={(event) =>
                field.onChange([
                  ...new Set(
                    event.target.value
                      .split("\n")
                      .map((value) => value.trim())
                      .filter(Boolean)
                  ),
                ])
              }
            />
          </div>
        )}
      />

      <ImageField
        name="seo.ogImage"
        label="Social Sharing Image"
        folder="blogs"
        disabled={disabled}
      />

      <Controller
        name="seo.noIndex"
        control={control}
        render={({ field }) => (
          <div className="flex items-center justify-between">
            <Label htmlFor="blog-no-index">
              Prevent search indexing
            </Label>

            <Switch
              id="blog-no-index"
              checked={field.value}
              disabled={disabled}
              onCheckedChange={field.onChange}
            />
          </div>
        )}
      />

      <div className="space-y-1 rounded-lg border p-4">
        <p className="text-xs text-muted-foreground">
          Search result preview
        </p>

        <p className="text-sm text-green-700">
          /blogs/{slug || "article-slug"}
        </p>

        <p className="text-lg text-blue-700">
          {metaTitle || "Article Meta Title"}
        </p>

        <p className="text-sm text-muted-foreground">
          {metaDescription || "Article meta description"}
        </p>
      </div>
    </div>
  );
}
