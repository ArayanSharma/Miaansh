import {
  useForm,
  FormProvider,
  useWatch,
  Controller,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

import { TextField } from "@/features/sections/components/fields/TextField";

import { FormField } from "@/shared/components/FormField";
import { SubmitButton } from "@/shared/components/SubmitButton";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { applyValidationErrors } from "@/shared/utils/getValidationErrors";

import { faqSchema } from "../schemas/faq.schema";

import {
  normalizeFaqValues,
  buildFaqPayload,
} from "../utils/faq.utils";

export function FaqForm({
  faq,
  services = [],
  servicesLoading = false,
  onSave,
  onCancel,
}) {
  const methods = useForm({
    resolver: zodResolver(faqSchema),

    defaultValues: normalizeFaqValues(faq),
  });

  const {
    control,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = methods;

  const scope = useWatch({
    control,
    name: "scope",
  });

  const answer = useWatch({
    control,
    name: "answer",
  });

  const submit = async (values) => {
    try {
      await onSave(buildFaqPayload(values));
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
          name="question"
          label="Question"
          required
          disabled={isSubmitting}
        />

        <TextField
          name="answer"
          label="Answer"
          multiline
          required
          disabled={isSubmitting}
        />

        <p className="text-right text-xs text-muted-foreground">
          {answer?.length || 0}/5000 characters
        </p>

        <FormField
          label="FAQ Scope"
          htmlFor="faq-scope"
          required
          error={errors.scope?.message}
        >
          <Controller
            name="scope"
            control={control}
            render={({ field }) => (
              <select
                id="faq-scope"
                value={field.value}
                disabled={isSubmitting}
                className="h-10 w-full rounded-md border bg-background px-3"
                onChange={(event) => {
                  const value = event.target.value;

                  field.onChange(value);

                  if (value === "general") {
                    setValue("service", null, {
                      shouldDirty: true,
                    });

                    clearErrors("service");
                  }
                }}
              >
                <option value="general">General FAQ</option>

                <option value="service">
                  Service Specific FAQ
                </option>
              </select>
            )}
          />
        </FormField>

        {scope === "service" && (
          <FormField
            label="Select Service"
            htmlFor="faq-service"
            required
            error={errors.service?.message}
          >
            <Controller
              name="service"
              control={control}
              render={({ field }) => (
                <select
                  id="faq-service"
                  value={field.value || ""}
                  disabled={
                    isSubmitting || servicesLoading
                  }
                  className="h-10 w-full rounded-md border bg-background px-3"
                  onChange={(event) =>
                    field.onChange(
                      event.target.value || null
                    )
                  }
                >
                  <option value="">
                    {servicesLoading
                      ? "Loading services..."
                      : "Select service"}
                  </option>

                  {services.map((service) => (
                    <option
                      key={service._id}
                      value={service._id}
                    >
                      {service.title}

                      {service.status === "draft"
                        ? " (Draft)"
                        : ""}
                    </option>
                  ))}
                </select>
              )}
            />
          </FormField>
        )}

        <TextField
          name="order"
          label="Display Order"
          type="number"
          disabled={isSubmitting}
        />

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-center justify-between gap-3 rounded-lg border p-3">
            <div className="space-y-0.5">
              <Label htmlFor="faq-status-switch">
                Active (Visible)
              </Label>
              <p className="text-xs text-muted-foreground">
                Show on the public website
              </p>
            </div>

            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Switch
                  id="faq-status-switch"
                  checked={field.value === "active"}
                  disabled={isSubmitting}
                  onCheckedChange={(checked) =>
                    field.onChange(
                      checked ? "active" : "inactive"
                    )
                  }
                />
              )}
            />
          </div>

          <div className="flex items-center justify-between gap-3 rounded-lg border p-3">
            <div className="space-y-0.5">
              <Label htmlFor="faq-featured-switch">
                Featured FAQ
              </Label>
              <p className="text-xs text-muted-foreground">
                Include when Featured Only is enabled
              </p>
            </div>

            <Controller
              name="isFeatured"
              control={control}
              render={({ field }) => (
                <Switch
                  id="faq-featured-switch"
                  checked={Boolean(field.value)}
                  disabled={isSubmitting}
                  onCheckedChange={field.onChange}
                />
              )}
            />
          </div>
        </div>

        {errors.root?.server && (
          <p
            role="alert"
            className="rounded-md bg-red-50 p-3 text-sm text-red-700"
          >
            {errors.root.server.message}
          </p>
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
            disabled={
              scope === "service" && servicesLoading
            }
          >
            {faq ? "Save Changes" : "Save FAQ"}
          </SubmitButton>
        </div>
      </form>
    </FormProvider>
  );
}
