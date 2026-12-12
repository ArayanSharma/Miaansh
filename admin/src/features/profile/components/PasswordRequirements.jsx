import { CheckCircle2, Circle } from "lucide-react";

import { cn } from "@/lib/utils";

export function PasswordRequirements({
  password = "",
  confirmPassword = "",
}) {
  const byteLength = new TextEncoder()
    .encode(password).length;

  const requirements = [
    {
      label: "At least 12 characters",
      valid: password.length >= 12,
    },
    {
      label: "Maximum 72 bytes",
      valid: byteLength > 0 && byteLength <= 72,
    },
    {
      label: "Passwords match",
      valid:
        Boolean(password) &&
        password === confirmPassword,
    },
  ];

  return (
    <div className="space-y-2 rounded-lg border bg-muted/30 p-4">

      <p className="text-sm font-medium">
        Password Requirements
      </p>

      {requirements.map(({ label, valid }) => {
        const Icon = valid ? CheckCircle2 : Circle;

        return (
          <div
            key={label}
            className={cn(
              "flex items-center gap-2 text-sm",
              valid
                ? "text-green-700"
                : "text-muted-foreground"
            )}
          >

            <Icon className="size-4" />

            {label}

          </div>
        );
      })}

      <p className="pt-2 text-xs text-muted-foreground">
        Use a unique password or a long passphrase.
        Avoid passwords used on other websites.
      </p>

    </div>
  );
}
