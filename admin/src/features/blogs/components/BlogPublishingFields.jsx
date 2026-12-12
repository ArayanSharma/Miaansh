import { Controller, useFormContext } from "react-hook-form";

import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/shared/constants/routes.constants";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { TextField } from "@/features/sections/components/fields/TextField";

import { ImageField } from "@/features/sections/components/fields/ImageField";

import { FormField } from "@/shared/components/FormField";
import { StatusBadge } from "@/shared/components/StatusBadge";

export function BlogPublishingFields({
  blog,
  categories,
  categoryLoading,
  categoryError,
  onRefreshCategories,
  disabled,
}) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <Label>Publication Status</Label>
        <StatusBadge status={blog?.status || "draft"} />
      </div>

      <FormField
        label="Category"
        htmlFor="blog-category"
        required
        error={errors.category?.message}
      >
        <select
          id="blog-category"
          {...register("category")}
          disabled={disabled}
          className="h-10 w-full rounded-md border bg-background px-3"
        >
          <option value="">Select category</option>

          {categories.map((category) => (
            <option
              key={category._id}
              value={category._id}
            >
              {category.name}
              {category.status === "inactive"
                ? " (Inactive)"
                : ""}
            </option>
          ))}
        </select>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Button asChild size="sm" variant="outline">
            <Link to={ROUTES.BLOG_CATEGORIES} target="_blank" rel="noopener noreferrer">Manage categories</Link>
          </Button>
          {onRefreshCategories && (
            <Button type="button" size="sm" variant="ghost" disabled={disabled || categoryLoading} onClick={onRefreshCategories}>
              {categoryLoading ? "Refreshing…" : "Refresh categories"}
            </Button>
          )}
        </div>
        {categoryError && <p role="alert" className="mt-1 text-sm text-red-600">{categoryError}</p>}
      </FormField>

      <ImageField
        name="featuredImage"
        label="Featured Image"
        folder="blogs"
        disabled={disabled}
      />

      <ImageField
        name="thumbnail"
        label="Thumbnail"
        folder="blogs"
        disabled={disabled}
      />

      <Controller
        name="tags"
        control={control}
        render={({ field }) => (
          <div className="space-y-2">
            <Label htmlFor="blog-tags">
              Tags — one per line
            </Label>

            <Textarea
              id="blog-tags"
              defaultValue={field.value.join("\n")}
              disabled={disabled}
              onBlur={(event) =>
                field.onChange([
                  ...new Set(
                    event.target.value
                      .split("\n")
                      .map((value) =>
                        value.trim().toLowerCase()
                      )
                      .filter(Boolean)
                  ),
                ])
              }
            />

            {errors.tags && (
              <p className="text-sm text-red-600">
                Check tag length and quantity (max 15).
              </p>
            )}
          </div>
        )}
      />

      <TextField
        name="order"
        label="Display Order"
        type="number"
        disabled={disabled}
      />

      <Controller
        name="isFeatured"
        control={control}
        render={({ field }) => (
          <div className="flex items-center justify-between">
            <Label htmlFor="blog-featured">
              Featured Blog
            </Label>

            <Switch
              id="blog-featured"
              checked={field.value}
              disabled={disabled}
              onCheckedChange={field.onChange}
            />
          </div>
        )}
      />
    </div>
  );
}
