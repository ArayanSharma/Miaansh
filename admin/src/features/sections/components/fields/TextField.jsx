import { useFormContext } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { FormField } from "@/shared/components/FormField";

export function TextField({
  name,
  label,
  multiline = false,
  type = "text",
  placeholder,
  disabled,
  required = false,
}) {
  const { register, getFieldState, formState } =
    useFormContext();

  const { error } = getFieldState(name, formState);

  const Component = multiline ? Textarea : Input;

  return (
    <FormField
      label={label}
      htmlFor={name}
      required={required}
      error={error?.message}
    >
      <Component
        id={name}
        placeholder={placeholder}
        disabled={disabled}
        {...(!multiline && { type })}
        {...(multiline && { rows: 4 })}
        {...register(name)}
      />
    </FormField>
  );
}
