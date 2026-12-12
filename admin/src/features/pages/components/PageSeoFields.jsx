import { useState } from "react";

import {
  Controller,
  useFormContext,
} from "react-hook-form";

import { Plus, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { FormField } from "@/shared/components/FormField";

import { MediaSelectField } from "@/shared/components/media/MediaSelectField";

export function PageSeoFields({ disabled }) {
  const [keyword, setKeyword] = useState("");

  const {
    register,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  const keywords = watch("seo.keywords") || [];

  const metaTitle = watch("seo.metaTitle") || "";

  const metaDescription = watch("seo.metaDescription") || "";

  const addKeyword = () => {
    const value = keyword.trim();

    if (!value || value.length > 100) return;

    if (
      keywords.some(
        (item) => item.toLowerCase() === value.toLowerCase()
      )
    ) {
      return;
    }

    if (keywords.length >= 20) return;

    setValue("seo.keywords", [...keywords, value], {
      shouldDirty: true,
      shouldValidate: true,
    });

    setKeyword("");
  };

  const removeKeyword = (value) => {
    setValue(
      "seo.keywords",
      keywords.filter((item) => item !== value),
      {
        shouldDirty: true,
        shouldValidate: true,
      }
    );
  };

  return (
    <div className="space-y-5">
      <FormField
        label="Meta Title"
        htmlFor="meta-title"
        error={errors.seo?.metaTitle?.message}
      >
        <Input
          id="meta-title"
          disabled={disabled}
          {...register("seo.metaTitle")}
        />

        <p className="text-xs text-muted-foreground">
          {metaTitle.length} characters. Aim for
          approximately 50–60 (max 70).
        </p>
      </FormField>

      <FormField
        label="Meta Description"
        htmlFor="meta-description"
        error={errors.seo?.metaDescription?.message}
      >
        <Textarea
          id="meta-description"
          rows={4}
          disabled={disabled}
          {...register("seo.metaDescription")}
        />

        <p className="text-xs text-muted-foreground">
          {metaDescription.length} characters. Aim for
          approximately 150–160 (max 170).
        </p>
      </FormField>

      <div className="space-y-3">
        <Label htmlFor="seo-keyword">SEO Keywords</Label>

        <div className="flex gap-2">
          <Input
            id="seo-keyword"
            value={keyword}
            maxLength={100}
            disabled={disabled || keywords.length >= 20}
            placeholder="Enter keyword"
            onChange={(event) =>
              setKeyword(event.target.value)
            }
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                addKeyword();
              }
            }}
          />

          <Button
            type="button"
            variant="outline"
            disabled={
              disabled ||
              !keyword.trim() ||
              keywords.length >= 20
            }
            onClick={addKeyword}
          >
            <Plus className="size-4" />
            Add
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          {keywords.map((item) => (
            <Badge
              key={item}
              variant="secondary"
              className="gap-2 py-1"
            >
              {item}

              <button
                type="button"
                disabled={disabled}
                aria-label={`Remove ${item}`}
                onClick={() => removeKeyword(item)}
              >
                <X className="size-3" />
              </button>
            </Badge>
          ))}
        </div>

        <p className="text-xs text-muted-foreground">
          {keywords.length}/20 keywords
        </p>

        {errors.seo?.keywords && (
          <p className="text-sm text-red-600">
            Please check the SEO keywords.
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label>Open Graph Image</Label>

        <p className="text-sm text-muted-foreground">
          Image used when sharing the page on supported
          social platforms.
        </p>

        <Controller
          name="seo.ogImage"
          control={control}
          render={({ field, fieldState }) => (
            <MediaSelectField
              value={field.value}
              onChange={field.onChange}
              initialFolder="pages"
              disabled={disabled}
              error={fieldState.error?.message}
            />
          )}
        />
      </div>

      <div className="flex items-center justify-between rounded-lg border p-4">
        <div className="space-y-1">
          <Label htmlFor="seo-no-index">
            Prevent Search Engine Indexing
          </Label>

          <p className="text-sm text-muted-foreground">
            Request search engines not to index this page.
          </p>
        </div>

        <Controller
          name="seo.noIndex"
          control={control}
          render={({ field }) => (
            <Switch
              id="seo-no-index"
              checked={field.value}
              onCheckedChange={field.onChange}
              disabled={disabled}
            />
          )}
        />
      </div>
    </div>
  );
}
