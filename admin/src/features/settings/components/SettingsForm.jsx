import { useEffect } from "react";

import {
  useForm,
  FormProvider,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { SubmitButton } from
  "@/shared/components/SubmitButton";

import { getErrorMessage } from
  "@/shared/utils/getErrorMessage";

import { applyValidationErrors } from
  "@/shared/utils/getValidationErrors";

import {
  SETTINGS_GROUPS,
} from "../constants/settings.constants";

import {
  SETTINGS_REGISTRY,
} from "../registry/settings.registry";

import {
  normalizeSettingsGroup,
} from "../utils/settings.utils";

export function SettingsForm({
  group,
  data,
  onSave,
  onDirtyChange,
  onSubmittingChange,
}) {
  const { schema, Component } =
    SETTINGS_REGISTRY[group];

  const groupInfo = SETTINGS_GROUPS.find(
    (item) => item.key === group
  );

  const methods = useForm({
    resolver: zodResolver(schema),
    defaultValues: normalizeSettingsGroup(group, data),
    shouldUnregister: false,
  });

  const {
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: {
      errors,
      isDirty,
      isSubmitting,
    },
  } = methods;

  useEffect(() => {
    onDirtyChange(isDirty);
  }, [isDirty, onDirtyChange]);

  useEffect(() => {
    onSubmittingChange(isSubmitting);
  }, [isSubmitting, onSubmittingChange]);

  const submit = async (values) => {
    clearErrors("root");

    try {
      const savedGroup = await onSave(group, values);

      reset(
        normalizeSettingsGroup(group, savedGroup)
      );

    } catch (error) {
      applyValidationErrors(error, setError);

      setError("root.server", {
        message: getErrorMessage(error),
      });
    }
  };

  const resetForm = () => {
    reset();
    clearErrors();
  };

  return (
    <Card>

      <CardHeader>

        <CardTitle>
          {groupInfo.label} Settings
        </CardTitle>

        <CardDescription>
          {groupInfo.description}
        </CardDescription>

      </CardHeader>

      <CardContent>

        <FormProvider {...methods}>

          <form
            onSubmit={handleSubmit(submit)}
            className="space-y-6"
          >

            <Component disabled={isSubmitting} />

            {errors.root?.server && (
              <div
                role="alert"
                className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {errors.root.server.message}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-5">

              <p className="text-sm text-muted-foreground">
                {isDirty
                  ? "You have unsaved changes."
                  : "No unsaved changes."}
              </p>

              <div className="flex gap-2">

                <Button
                  type="button"
                  variant="outline"
                  disabled={!isDirty || isSubmitting}
                  onClick={resetForm}
                >
                  Reset
                </Button>

                <SubmitButton
                  loading={isSubmitting}
                  disabled={!isDirty}
                  loadingText="Saving..."
                >
                  Save Changes
                </SubmitButton>

              </div>

            </div>

          </form>

        </FormProvider>

      </CardContent>

    </Card>
  );
}
