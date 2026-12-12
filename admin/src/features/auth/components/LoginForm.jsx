import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  LoaderCircle,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { PasswordInput } from "./PasswordInput";

import { useAuth } from "../hooks/useAuth";
import { loginSchema } from "../schemas/auth.schema";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { applyValidationErrors } from "@/shared/utils/getValidationErrors";

export function LoginForm() {
  const {
    login,
    isSubmitting: authSubmitting,
    sessionMessage,
    clearSessionMessage,
  } = useAuth();

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      email: "",
      password: "",
    },

    mode: "onSubmit",
  });

  const isBusy = isSubmitting || authSubmitting;

  const onSubmit = async (data) => {
    clearErrors("root");
    clearSessionMessage();

    try {
      await login(data);

      reset();
    } catch (error) {
      const hasFieldErrors = applyValidationErrors(
        error,
        setError
      );

      if (!hasFieldErrors) {
        setError("root.server", {
          type: "server",
          message: getErrorMessage(error),
        });
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
      noValidate
    >
      {sessionMessage && (
        <div
          role="status"
          className="rounded-lg border bg-slate-50 p-3 text-sm text-slate-600"
        >
          {sessionMessage}
        </div>
      )}

      {errors.root?.server && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" />

          <span>{errors.root.server.message}</span>
        </div>
      )}

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email">Email address</Label>

        <Input
          id="email"
          type="email"
          placeholder="Enter your email"
          autoComplete="username"
          disabled={isBusy}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={
            errors.email ? "email-error" : undefined
          }
          className="h-11"
          {...register("email")}
        />

        {errors.email && (
          <p
            id="email-error"
            className="text-sm text-red-600"
          >
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Password */}
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>

        <PasswordInput
          id="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          disabled={isBusy}
          aria-invalid={Boolean(errors.password)}
          aria-describedby={
            errors.password ? "password-error" : undefined
          }
          className="h-11"
          {...register("password")}
        />

        {errors.password && (
          <p
            id="password-error"
            className="text-sm text-red-600"
          >
            {errors.password.message}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isBusy}
        className="h-11 w-full bg-teal-700 text-white hover:bg-teal-800"
      >
        {isBusy ? (
          <>
            <LoaderCircle className="size-4 animate-spin" />
            Signing in...
          </>
        ) : (
          <>
            Sign in
            <ArrowRight className="size-4" />
          </>
        )}
      </Button>
    </form>
  );
}
