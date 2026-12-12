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

import { TextField } from
  "@/features/sections/components/fields/TextField";

import { ImageField } from
  "@/features/sections/components/fields/ImageField";

import { getErrorMessage } from
  "@/shared/utils/getErrorMessage";

import { applyValidationErrors } from
  "@/shared/utils/getValidationErrors";

import { profileSchema } from
  "../schemas/profile.schema";

import { normalizeProfileValues } from
  "../utils/profile.utils";

export function ProfileForm({ admin, onSave }) {
  const methods = useForm({
    resolver: zodResolver(profileSchema),

    defaultValues: normalizeProfileValues(admin),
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

  const submit = async (values) => {
    clearErrors("root");

    try {
      const updatedAdmin = await onSave(values);

      reset(
        normalizeProfileValues(
          updatedAdmin || values
        )
      );

    } catch (error) {
      applyValidationErrors(error, setError);

      setError("root.server", {
        message: getErrorMessage(error),
      });
    }
  };

  return (
    <Card>

      <CardHeader>

        <CardTitle>Personal Information</CardTitle>

        <CardDescription>
          Update your administrator account details.
        </CardDescription>

      </CardHeader>

      <CardContent>

        <FormProvider {...methods}>

          <form
            onSubmit={handleSubmit(submit)}
            className="space-y-6"
          >

            <ImageField
              name="avatar"
              label="Profile Picture"
              folder="profile"
              disabled={isSubmitting}
            />

            <TextField
              name="name"
              label="Full Name"
              required
              disabled={isSubmitting}
            />

            <TextField
              name="email"
              label="Email Address"
              type="email"
              required
              disabled={isSubmitting}
            />

            {errors.root?.server && (
              <div
                role="alert"
                className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {errors.root.server.message}
              </div>
            )}

            <div className="flex flex-wrap justify-end gap-3 border-t pt-5">

              <Button
                type="button"
                variant="outline"
                disabled={!isDirty || isSubmitting}
                onClick={() => reset()}
              >
                Reset
              </Button>

              <SubmitButton
                loading={isSubmitting}
                disabled={!isDirty}
                loadingText="Updating..."
              >
                Save Changes
              </SubmitButton>

            </div>

          </form>

        </FormProvider>

      </CardContent>

    </Card>
  );
}
