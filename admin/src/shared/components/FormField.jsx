import { Label } from "@/components/ui/label";

export function FormField({
  label,
  htmlFor,
  required = false,
  description,
  error,
  children,
}) {
  return (
    <div className="space-y-2">
      {label && (
        <Label htmlFor={htmlFor}>
          {label}

          {required && (
            <span aria-hidden="true" className="text-red-600">
              *
            </span>
          )}
        </Label>
      )}

      {children}

      {description && (
        <p
          id={htmlFor ? `${htmlFor}-description` : undefined}
          className="text-xs text-muted-foreground"
        >
          {description}
        </p>
      )}

      {error && (
        <p
          id={htmlFor ? `${htmlFor}-error` : undefined}
          role="alert"
          className="text-sm text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}
