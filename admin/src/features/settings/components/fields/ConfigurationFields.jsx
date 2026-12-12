import { AlertTriangle } from "lucide-react";

import { TextField } from
  "@/features/sections/components/fields/TextField";

import { BooleanField } from
  "@/features/sections/components/fields/BooleanField";

export function ConfigurationFields({ disabled }) {
  return (
    <div className="space-y-6">

      <div className="space-y-4">

        <h3 className="font-semibold">
          Maintenance Mode
        </h3>

        <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-800">

          <AlertTriangle className="size-5 shrink-0" />

          <p className="text-sm">
            Enabling maintenance mode will display
            the maintenance screen once public website
            integration is implemented.
          </p>

        </div>

        <BooleanField
          name="maintenanceMode"
          label="Enable Maintenance Mode"
          disabled={disabled}
        />

        <TextField
          name="maintenanceMessage"
          label="Maintenance Message"
          multiline
          disabled={disabled}
        />

      </div>

      <div className="space-y-4 border-t pt-6">

        <h3 className="font-semibold">
          Website Announcement
        </h3>

        <BooleanField
          name="announcement.isVisible"
          label="Show Announcement"
          disabled={disabled}
        />

        <TextField
          name="announcement.message"
          label="Announcement Message"
          multiline
          disabled={disabled}
        />

        <TextField
          name="announcement.link"
          label="Announcement Link"
          placeholder="/services"
          disabled={disabled}
        />

      </div>

    </div>
  );
}
