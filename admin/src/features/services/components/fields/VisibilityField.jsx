import { Controller, useFormContext } from "react-hook-form";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export function VisibilityField({ name, disabled }) {
  const { control } = useFormContext();

  return (
    <div className="flex items-center justify-between rounded-lg border p-4">
      <div>
        <Label htmlFor={name}>Section Visibility</Label>

        <p className="text-sm text-muted-foreground">
          Show this section on the public website.
        </p>
      </div>

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Switch
            id={name}
            checked={Boolean(field.value)}
            disabled={disabled}
            onCheckedChange={field.onChange}
          />
        )}
      />
    </div>
  );
}
