import {
  useFormContext,
  Controller,
} from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

import { FormField } from "@/shared/components/FormField";

import { PAGE_KEYS } from "../constants/page.constants";

export function PageGeneralFields({ page, disabled }) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext();

  const fixedSlug = ![PAGE_KEYS.ABOUT, PAGE_KEYS.SERVICES, PAGE_KEYS.GALLERY].includes(page.pageKey);

  return (
    <div className="space-y-5">
      <FormField
        label="Page Title"
        htmlFor="page-title"
        required
        error={errors.title?.message}
      >
        <Input
          id="page-title"
          disabled={disabled}
          {...register("title")}
        />
      </FormField>

      <FormField
        label="Page Slug"
        htmlFor="page-slug"
        required
        description={
          fixedSlug
            ? "This page uses a fixed public route."
            : "Changing the slug changes the public page URL."
        }
        error={errors.slug?.message}
      >
        <Input
          id="page-slug"
          readOnly={fixedSlug}
          disabled={disabled}
          {...register("slug")}
        />
      </FormField>

      <FormField
        label="Description"
        htmlFor="page-description"
        error={errors.description?.message}
      >
        <Textarea
          id="page-description"
          rows={5}
          disabled={disabled}
          {...register("description")}
        />
      </FormField>

      <FormField
        label="Navigation Order"
        htmlFor="page-order"
        error={errors.order?.message}
      >
        <Input
          id="page-order"
          type="number"
          min={0}
          max={1000}
          disabled={disabled}
          {...register("order")}
        />
      </FormField>

      <div className="flex items-center justify-between rounded-lg border p-4">
        <div className="space-y-1">
          <Label htmlFor="show-navigation">
            Show in Navigation
          </Label>

          <p className="text-sm text-muted-foreground">
            Display this page in website navigation when
            published.
          </p>
        </div>

        <Controller
          name="showInNavigation"
          control={control}
          render={({ field }) => (
            <Switch
              id="show-navigation"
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
