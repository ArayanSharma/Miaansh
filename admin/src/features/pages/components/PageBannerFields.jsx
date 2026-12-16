import {
  Controller,
  useFormContext,
} from "react-hook-form";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

import { FormField } from "@/shared/components/FormField";

import { Textarea } from "@/components/ui/textarea";
import { ImageField } from "@/features/sections/components/fields/ImageField";
import { ButtonsField } from "@/features/sections/components/fields/ButtonsField";
import { MediaSelectField } from "@/shared/components/media/MediaSelectField";

export function PageBannerFields({ gallery, disabled }) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between rounded-lg border p-4">
        <div className="space-y-1">
          <Label htmlFor="banner-visible">
            Show Page Banner
          </Label>

          <p className="text-sm text-muted-foreground">
            Display the banner on the public page.
          </p>
        </div>

        <Controller
          name="banner.isVisible"
          control={control}
          render={({ field }) => (
            <Switch
              id="banner-visible"
              checked={field.value}
              onCheckedChange={field.onChange}
              disabled={disabled}
            />
          )}
        />
      </div>

      <FormField
        label="Banner Heading"
        htmlFor="banner-heading"
        error={errors.banner?.heading?.message}
      >
        <Textarea
          id="banner-heading"
          rows={2}
          maxLength={200}
          disabled={disabled}
          {...register("banner.heading")}
        />
      </FormField>

      <FormField
        label="Banner Description"
        htmlFor="banner-subheading"
        error={errors.banner?.subheading?.message}
      >
        <Textarea
          id="banner-subheading"
          maxLength={500}
          disabled={disabled}
          {...register("banner.subheading")}
        />
      </FormField>

      <div className="space-y-2">
        <Label>Banner Image</Label>

        <Controller
          name="banner.image"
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
      <ImageField name="banner.mobileImage" label="Mobile Banner Image" disabled={disabled} />
      {gallery && (
        <>
          <ImageField name="banner.secondaryImage" label="Overlapping aircraft image" disabled={disabled} />
          <FormField label="Image caption" htmlFor="banner-caption" error={errors.banner?.caption?.message}>
            <Textarea id="banner-caption" maxLength={100} disabled={disabled} {...register("banner.caption")} />
          </FormField>
          <p className="text-sm text-muted-foreground">Use /gallery#gallery-grid for the first button to scroll to the collection.</p>
        </>
      )}
      <ButtonsField name="banner.buttons" disabled={disabled} />
    </div>
  );
}
