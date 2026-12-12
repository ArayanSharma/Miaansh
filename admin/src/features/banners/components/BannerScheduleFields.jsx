import { Controller, useFormContext } from "react-hook-form";

import { Label } from "@/components/ui/label";

import { Switch } from "@/components/ui/switch";

import { TextField } from "@/features/sections/components/fields/TextField";

export function BannerScheduleFields({ disabled }) {
  const { control } = useFormContext();

  const timezone =
    Intl.DateTimeFormat().resolvedOptions().timeZone;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between rounded-lg border p-4">
        <div className="space-y-1">
          <Label htmlFor="banner-status">
            Active Banner
          </Label>

          <p className="text-sm text-muted-foreground">
            Allow this banner to appear when its schedule is
            eligible.
          </p>
        </div>

        <Controller
          name="status"
          control={control}
          render={({ field }) => (
            <Switch
              id="banner-status"
              checked={field.value === "active"}
              disabled={disabled}
              onCheckedChange={(checked) =>
                field.onChange(
                  checked ? "active" : "inactive"
                )
              }
            />
          )}
        />
      </div>

      <TextField
        name="startDate"
        label="Start Date & Time"
        type="datetime-local"
        disabled={disabled}
      />

      <TextField
        name="endDate"
        label="End Date & Time"
        type="datetime-local"
        disabled={disabled}
      />

      <div className="rounded-lg bg-slate-50 p-4 text-sm text-muted-foreground">
        <p>Timezone: {timezone}</p>

        <p className="mt-2">
          Leave both dates empty to display the banner
          without scheduling restrictions.
        </p>
      </div>
    </div>
  );
}
