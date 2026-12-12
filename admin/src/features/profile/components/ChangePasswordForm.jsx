import {
  useForm,
  FormProvider,
  useWatch,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { ShieldAlert } from "lucide-react";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

import { SubmitButton } from
  "@/shared/components/SubmitButton";

import { getErrorMessage } from
  "@/shared/utils/getErrorMessage";

import { applyValidationErrors } from
  "@/shared/utils/getValidationErrors";

import { PasswordField } from "./PasswordField";

import { PasswordRequirements } from
  "./PasswordRequirements";

import { changePasswordSchema } from
  "../schemas/profile.schema";

export function ChangePasswordForm({ onSubmit }) {
  const methods = useForm({
    resolver: zodResolver(changePasswordSchema),

    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const {
    control,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: {
      errors,
      isSubmitting,
    },
  } = methods;

  const newPassword = useWatch({
    control,
    name: "newPassword",
  });

  const confirmPassword = useWatch({
    control,
    name: "confirmPassword",
  });

  const submit = async (values) => {
    clearErrors("root");

    try {
      await onSubmit({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      });

      reset();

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

        <CardTitle>Change Password</CardTitle>

        <CardDescription>
          Update your password to keep your account secure.
        </CardDescription>

      </CardHeader>

      <CardContent>

        <FormProvider {...methods}>

          <form
            onSubmit={handleSubmit(submit)}
            className="space-y-5"
          >

            <PasswordField
              name="currentPassword"
              label="Current Password"
              autoComplete="current-password"
              disabled={isSubmitting}
            />

            <PasswordField
              name="newPassword"
              label="New Password"
              disabled={isSubmitting}
            />

            <PasswordField
              name="confirmPassword"
              label="Confirm New Password"
              disabled={isSubmitting}
            />

            <PasswordRequirements
              password={newPassword}
              confirmPassword={confirmPassword}
            />

            <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-800">

              <ShieldAlert className="size-5 shrink-0" />

              <p className="text-sm">
                Changing your password will revoke
                existing login sessions. You will need
                to sign in again using your new password.
              </p>

            </div>

            {errors.root?.server && (
              <div
                role="alert"
                className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {errors.root.server.message}
              </div>
            )}

            <div className="flex justify-end">

              <SubmitButton
                loading={isSubmitting}
                loadingText="Changing Password..."
              >
                Change Password
              </SubmitButton>

            </div>

          </form>

        </FormProvider>

      </CardContent>

    </Card>
  );
}
