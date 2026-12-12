import {
  Controller,
  useFormContext,
  useWatch,
} from "react-hook-form";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

import { TextField } from "@/features/sections/components/fields/TextField";
import { ImageField } from "@/features/sections/components/fields/ImageField";

export function SEOFields({ disabled }) {
  const { control } = useFormContext();

  const seo = useWatch({ control, name: "seo" });

  const slug = useWatch({ control, name: "slug" });

  return (
    <div className="space-y-5">
      <TextField
        name="seo.metaTitle"
        label="Meta Title"
        disabled={disabled}
      />

      <p className="text-xs text-muted-foreground">
        {seo.metaTitle.length}/70 characters
      </p>

      <TextField
        name="seo.metaDescription"
        label="Meta Description"
        multiline
        disabled={disabled}
      />

      <p className="text-xs text-muted-foreground">
        {seo.metaDescription.length}/170 characters
      </p>

      <Controller
        name="seo.keywords"
        control={control}
        render={({ field, fieldState }) => (
          <div className="space-y-2">
            <Label htmlFor="seo-keywords">
              SEO Keywords
            </Label>

            <Input
              id="seo-keywords"
              defaultValue={field.value.join(", ")}
              disabled={disabled}
              onBlur={(event) => {
                field.onChange([
                  ...new Set(
                    event.target.value
                      .split(",")
                      .map((item) => item.trim())
                      .filter(Boolean)
                  ),
                ]);

                field.onBlur();
              }}
            />

            <p className="text-xs text-muted-foreground">
              Separate keywords with commas.
            </p>

            {fieldState.error && (
              <p className="text-sm text-red-600">
                Check keyword length and count.
              </p>
            )}
          </div>
        )}
      />

      <ImageField
        name="seo.ogImage"
        label="Social Sharing Image"
        folder="services"
        disabled={disabled}
      />

      <Controller
        name="seo.noIndex"
        control={control}
        render={({ field }) => (
          <div className="flex items-center gap-3">
            <Switch
              id="service-noindex"
              checked={field.value}
              disabled={disabled}
              onCheckedChange={field.onChange}
            />

            <Label htmlFor="service-noindex">
              Request search engines not to index this page
            </Label>
          </div>
        )}
      />

      <div className="space-y-2 rounded-lg border p-4">
        <p className="text-xs text-muted-foreground">
          Search Engine Preview
        </p>

        <p className="text-xs text-green-700">
          /services/{slug}
        </p>

        <h3 className="text-lg text-blue-700">
          {seo.metaTitle || "Service Title"}
        </h3>

        <p className="text-sm text-muted-foreground">
          {seo.metaDescription || "Service description"}
        </p>
      </div>
    </div>
  );
}
