import {
  useForm,
  FormProvider,
  Controller,
  useWatch,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";

import { TextField } from "@/features/sections/components/fields/TextField";
import { ImageField } from "@/features/sections/components/fields/ImageField";

import { FilterSelect } from "@/shared/components/FilterSelect";
import { FormField } from "@/shared/components/FormField";
import { GALLERY_ICON_KEYS } from "../../constants/gallery.constants";
import { SubmitButton } from "@/shared/components/SubmitButton";
import { generateSlug } from "@/shared/utils/generateSlug";
import { getErrorMessage } from "@/shared/utils/getErrorMessage";
import { applyValidationErrors } from "@/shared/utils/getValidationErrors";

import { categorySchema } from "../schemas/category.schema";
import { normalizeCategoryValues } from "../../utils/gallery.utils";

export function CategoryForm({
  category,
  onSubmit,
  onCancel,
}) {
  const methods = useForm({
    resolver: zodResolver(categorySchema),
    defaultValues: normalizeCategoryValues(category),
  });

  const {
    control,
    setValue,
    setError,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  const name = useWatch({
    control,
    name: "name",
  });

  const submit = async (values) => {
    try {
      await onSubmit(values);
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
        <TextField
          name="name"
          label="Category Name"
          required
          disabled={isSubmitting}
        />

        <TextField
          name="slug"
          label="Category Slug"
          required
          disabled={isSubmitting}
        />

        <Button
          type="button"
          variant="outline"
          disabled={isSubmitting || !name}
          onClick={() =>
            setValue("slug", generateSlug(name), {
              shouldDirty: true,
              shouldValidate: true,
            })
          }
        >
          Generate Slug
        </Button>

        <TextField
          name="description"
          label="Description"
          multiline
          disabled={isSubmitting}
        />

        <Controller
          name="icon"
          control={control}
          render={({ field, fieldState }) => (
            <FormField label="Filter Icon" error={fieldState.error?.message}>
              <FilterSelect
                value={field.value || "none"}
                onChange={(icon) => field.onChange(icon === "none" ? null : icon)}
                options={[{ value: "none", label: "No icon" }, ...GALLERY_ICON_KEYS.map((icon) => ({ value: icon, label: icon }))]}
                placeholder="Filter icon"
                disabled={isSubmitting}
              />
            </FormField>
          )}
        />

        <ImageField
          name="coverImage"
          label="Category Cover Image"
          folder="gallery"
          disabled={isSubmitting}
        />

        <TextField
          name="order"
          label="Display Order"
          type="number"
          disabled={isSubmitting}
        />

        {category?.categoryKey && (
          <p className="rounded-md bg-slate-100 p-3 text-sm">
            This is a default category and cannot be
            deleted.
          </p>
        )}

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
            {category ? "Save Changes" : "Create Category"}
          </SubmitButton>
        </div>
      </form>
    </FormProvider>
  );
}
