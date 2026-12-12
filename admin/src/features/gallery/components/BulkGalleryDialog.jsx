import {
  useForm,
  FormProvider,
  Controller,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { TextField } from "@/features/sections/components/fields/TextField";
import { ImageField } from "@/features/sections/components/fields/ImageField";
import { SubmitButton } from "@/shared/components/SubmitButton";
import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { bulkGallerySchema } from "../schemas/gallery.schema";

export function BulkGalleryDialog({
  open,
  categories,
  onClose,
  onSave,
}) {
  const methods = useForm({
    resolver: zodResolver(bulkGallerySchema),
    defaultValues: {
      titlePrefix: "",
      category: "",
      images: [null],
      status: "inactive",
    },
  });

  const {
    register,
    control,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = methods;

  const close = () => {
    reset();
    onClose();
  };

  const submit = async (values) => {
    try {
      await onSave(values);
      close();
    } catch (error) {
      setError("root.server", {
        message: getErrorMessage(error),
      });
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!value && !isSubmitting) close();
      }}
    >
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            Add Multiple Gallery Images
          </DialogTitle>

          <DialogDescription>
            Select media images and assign a category.
          </DialogDescription>
        </DialogHeader>

        <FormProvider {...methods}>
          <form
            onSubmit={handleSubmit(submit)}
            className="space-y-5"
          >
            <TextField
              name="titlePrefix"
              label="Title Prefix (Optional)"
              placeholder="e.g. Helicopter Charter"
              disabled={isSubmitting}
            />

            <div className="space-y-2">
              <label htmlFor="bulk-category">Category</label>

              <select
                id="bulk-category"
                {...register("category")}
                disabled={isSubmitting}
                className="h-10 w-full rounded-md border px-3"
              >
                <option value="">Select category</option>

                {categories
                  .filter((c) => c.status === "active")
                  .map((category) => (
                    <option
                      key={category._id}
                      value={category._id}
                    >
                      {category.name}
                    </option>
                  ))}
              </select>

              {errors.category && (
                <p className="text-sm text-red-600">
                  {errors.category.message}
                </p>
              )}
            </div>

            <Controller
              name="images"
              control={control}
              render={({ field }) => (
                <div className="space-y-4">
                  {field.value.map((image, index) => (
                    <div
                      key={index}
                      className="space-y-2 rounded-lg border p-3"
                    >
                      <ImageField
                        name={`images.${index}`}
                        label={`Image ${index + 1}`}
                        folder="gallery"
                        disabled={isSubmitting}
                      />

                      <Button
                        type="button"
                        variant="ghost"
                        disabled={isSubmitting}
                        onClick={() =>
                          field.onChange(
                            field.value.filter(
                              (_, i) => i !== index
                            )
                          )
                        }
                      >
                        <Trash2 className="size-4" />
                        Remove
                      </Button>
                    </div>
                  ))}

                  <Button
                    type="button"
                    variant="outline"
                    disabled={
                      isSubmitting ||
                      field.value.length >= 20
                    }
                    onClick={() =>
                      field.onChange([...field.value, null])
                    }
                  >
                    <Plus className="size-4" />
                    Add Image
                  </Button>
                </div>
              )}
            />

            {errors.images && (
              <p className="text-sm text-red-600">
                {errors.images.message ||
                  "Check all selected images."}
              </p>
            )}

            <div className="space-y-2">
              <label htmlFor="bulk-status">Status</label>

              <select
                id="bulk-status"
                {...register("status")}
                disabled={isSubmitting}
                className="h-10 w-full rounded-md border px-3"
              >
                <option value="inactive">Inactive</option>
                <option value="active">Active</option>
              </select>
            </div>

            {errors.root?.server && (
              <p
                role="alert"
                className="text-sm text-red-600"
              >
                {errors.root.server.message}
              </p>
            )}

            <div className="flex justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                disabled={isSubmitting}
                onClick={close}
              >
                Cancel
              </Button>

              <SubmitButton loading={isSubmitting}>
                Add Images
              </SubmitButton>
            </div>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
