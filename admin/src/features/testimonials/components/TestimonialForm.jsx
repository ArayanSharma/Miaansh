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

import { FormField } from "@/shared/components/FormField";
import { SubmitButton } from "@/shared/components/SubmitButton";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { applyValidationErrors } from "@/shared/utils/getValidationErrors";

import { testimonialSchema } from "../schemas/testimonial.schema";

import { normalizeTestimonialValues } from "../utils/testimonial.utils";

import { StarRating } from "./StarRating";

export function TestimonialForm({
  testimonial,
  onSave,
  onCancel,
}) {
  const methods = useForm({
    resolver: zodResolver(testimonialSchema),

    defaultValues: normalizeTestimonialValues(testimonial),
  });

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = methods;

  const message = useWatch({
    control,
    name: "message",
  });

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
        className="space-y-5"
      >
        <ImageField
          name="avatar"
          label="Customer Avatar"
          folder="testimonials"
          disabled={isSubmitting}
        />

        <ImageField
          name="coverImage"
          label="Testimonial Cover Image"
          folder="testimonials"
          disabled={isSubmitting}
        />

        <TextField
          name="name"
          label="Customer Name"
          required
          disabled={isSubmitting}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            name="designation"
            label="Designation"
            disabled={isSubmitting}
          />

          <TextField
            name="company"
            label="Company"
            disabled={isSubmitting}
          />
        </div>

        <TextField
          name="message"
          label="Customer Feedback"
          multiline
          required
          disabled={isSubmitting}
        />

        <p className="text-right text-xs text-muted-foreground">
          {message?.length || 0}/2000 characters
        </p>

        <FormField
          label="Customer Rating (Optional)"
          error={errors.rating?.message}
        >
          <Controller
            name="rating"
            control={control}
            render={({ field }) => (
              <StarRating
                value={field.value}
                onChange={field.onChange}
                disabled={isSubmitting}
              />
            )}
          />
        </FormField>

        <TextField
          name="order"
          label="Display Order"
          type="number"
          disabled={isSubmitting}
        />

        {errors.root?.server && (
          <div
            role="alert"
            className="rounded-md bg-red-50 p-3 text-sm text-red-700"
          >
            {errors.root.server.message}
          </div>
        )}

        <div className="flex justify-end gap-3 border-t pt-4">
          <Button
            type="button"
            variant="outline"
            disabled={isSubmitting}
            onClick={onCancel}
          >
            Cancel
          </Button>

          <SubmitButton
            loading={isSubmitting}
            loadingText="Saving..."
          >
            {testimonial
              ? "Save Changes"
              : "Save Testimonial"}
          </SubmitButton>
        </div>
      </form>
    </FormProvider>
  );
}
