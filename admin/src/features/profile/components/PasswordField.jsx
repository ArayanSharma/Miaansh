import { useState } from "react";

import { useFormContext } from "react-hook-form";

import { Eye, EyeOff } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { FormField } from
  "@/shared/components/FormField";

export function PasswordField({
  name,
  label,
  autoComplete = "new-password",
  disabled = false,
}) {
  const [visible, setVisible] = useState(false);

  const {
    register,
    getFieldState,
    formState,
  } = useFormContext();

  const error = getFieldState(
    name,
    formState
  ).error?.message;

  return (
    <FormField
      label={label}
      htmlFor={name}
      required
      error={error}
    >

      <div className="relative">

        <Input
          id={name}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          className="pr-12"
          {...register(name)}
        />

        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled={disabled}
          className="absolute right-1 top-1/2 -translate-y-1/2"
          aria-label={
            visible
              ? `Hide ${label}`
              : `Show ${label}`
          }
          aria-pressed={visible}
          onClick={() => setVisible((value) => !value)}
        >

          {visible ? (
            <EyeOff className="size-4" />
          ) : (
            <Eye className="size-4" />
          )}

        </Button>

      </div>

    </FormField>
  );
}
