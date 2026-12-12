import {
  useForm,
  FormProvider,
  Controller,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

import { TextField } from "@/features/sections/components/fields/TextField";
import { ImageField } from "@/features/sections/components/fields/ImageField";

import { FormField } from "@/shared/components/FormField";
import { SubmitButton } from "@/shared/components/SubmitButton";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";
import { applyValidationErrors } from "@/shared/utils/getValidationErrors";

import { gallerySchema } from "../schemas/gallery.schema";

import {
  normalizeGalleryValues,
  buildGalleryPayload,
} from "../utils/gallery.utils";

export function GalleryForm({
  item,
  categories,
  onSubmit,
  onCancel,
}) {
  const methods = useForm({
    resolver: zodResolver(gallerySchema),
    defaultValues: normalizeGalleryValues(item),
  });

  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = methods;

  const submit = async (values) => {
    try {
      await onSubmit(buildGalleryPayload(values));
    } catch (error) {
      applyValidationErrors(error, setError);

      setError("root.server", {
        message: getErrorMessage(error),
      });
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(submit)}
        className="space-y-5"
      >
        <ImageField
          name="image"
          label="Gallery Image"
          folder="gallery"
          disabled={isSubmitting}
        />

        <TextField
          name="title"
          label="Image Title"
          required
          disabled={isSubmitting}
        />

        <FormField
          label="Category"
          htmlFor="gallery-category"
          required
          error={errors.category?.message}
        >
          <select
            id="gallery-category"
            {...register("category")}
            disabled={isSubmitting}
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
        </FormField>

        <TextField
          name="description"
          label="Description"
          multiline
          disabled={isSubmitting}
        />

        <TextField
          name="altText"
          label="Alt Text"
          disabled={isSubmitting}
        />

        <TextField
          name="location"
          label="Location"
          disabled={isSubmitting}
        />

        <TextField
          name="eventDate"
          label="Event Date"
          type="date"
          disabled={isSubmitting}
        />

        <TextField
          name="order"
          label="Display Order"
          type="number"
          disabled={isSubmitting}
        />

        {!item && (
          <FormField label="Status" htmlFor="gallery-status">
            <select
              id="gallery-status"
              {...register("status")}
              disabled={isSubmitting}
              className="h-10 w-full rounded-md border bg-background px-3"
            >
              <option value="inactive">Inactive</option>
              <option value="active">Active</option>
            </select>
          </FormField>
        )}

        <Controller
          name="isFeatured"
          control={control}
          render={({ field }) => (
            <div className="flex items-center justify-between rounded-lg border p-4">
              <Label htmlFor="gallery-featured">
                Featured Image
              </Label>

              <Switch
                id="gallery-featured"
                checked={field.value}
                disabled={isSubmitting}
                onCheckedChange={field.onChange}
              />
            </div>
          )}
        />

        {errors.root?.server && (
          <p role="alert" className="text-sm text-red-600">
            {errors.root.server.message}
          </p>
        )}

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            disabled={isSubmitting}
            onClick={onCancel}
          >
            Cancel
          </Button>

          <SubmitButton loading={isSubmitting}>
            {item ? "Save Changes" : "Add Image"}
          </SubmitButton>
        </div>
      </form>
    </FormProvider>
  );
}
