import {
  Controller,
  useFormContext,
  useWatch,
} from "react-hook-form";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

import { StatusBadge } from "@/shared/components/StatusBadge";
import { TextField } from "@/features/sections/components/fields/TextField";

export function PublishingFields({ disabled }) {
  const { control } = useFormContext();

  const status = useWatch({
    control,
    name: "status",
  });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between rounded-lg border p-4">
        <Label>Current Status</Label>

        <StatusBadge status={status} />
      </div>

      <Controller
        name="isFeatured"
        control={control}
        render={({ field }) => (
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
              <Label htmlFor="featured-service">
                Featured Service
              </Label>

              <p className="text-sm text-muted-foreground">
                Include in eligible featured service
                sections.
              </p>
            </div>

            <Switch
              id="featured-service"
              checked={field.value}
              disabled={disabled}
              onCheckedChange={field.onChange}
            />
          </div>
        )}
      />

      <TextField
        name="order"
        label="Display Order"
        type="number"
        disabled={disabled}
      />

      <p className="rounded-lg bg-slate-50 p-4 text-sm text-muted-foreground">
        Save your service content first. Use the Publish
        action from the services listing to make a draft
        service publicly available.
      </p>
    </div>
  );
}
