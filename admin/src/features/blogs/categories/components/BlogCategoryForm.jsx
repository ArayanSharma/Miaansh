import {
  useForm,
  FormProvider,
  useWatch,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";

import { TextField } from "@/features/sections/components/fields/TextField";

import { ImageField } from "@/features/sections/components/fields/ImageField";

import { SubmitButton } from "@/shared/components/SubmitButton";

import { generateSlug } from "@/shared/utils/generateSlug";
import { getErrorMessage } from "@/shared/utils/getErrorMessage";
import { applyValidationErrors } from "@/shared/utils/getValidationErrors";

import { blogCategorySchema } from "../schemas/category.schema";

export function BlogCategoryForm({
  category,
  onSave,
  onCancel,
}) {
  const methods = useForm({
    resolver: zodResolver(blogCategorySchema),

    defaultValues: {
      name: category?.name || "",
      slug: category?.slug || "",
      description: category?.description || "",
      coverImage:
        category?.coverImage?._id ||
        category?.coverImage ||
        null,
      status: category?.status || "active",
      order: category?.order ?? 0,
    },
  });

  const {
    control,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = methods;

  const name = useWatch({ control, name: "name" });

  const submit = async (values) => {
    try {
      await onSave(values);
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
        className="space-y-4"
      >
        <TextField
          name="name"
          label="Category Name"
          required
          disabled={isSubmitting}
        />

        <TextField
          name="slug"
          label="Slug"
          required
          disabled={isSubmitting}
        />

        <Button
          type="button"
          variant="outline"
          disabled={!name || isSubmitting}
          onClick={() =>
            setValue("slug", generateSlug(name), {
              shouldValidate: true,
              shouldDirty: true,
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

        <ImageField
          name="coverImage"
          label="Cover Image"
          folder="blogs"
          disabled={isSubmitting}
        />

        <TextField
          name="order"
          label="Display Order"
          type="number"
          disabled={isSubmitting}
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
            Save Category
          </SubmitButton>
        </div>
      </form>
    </FormProvider>
  );
}
