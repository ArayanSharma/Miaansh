import { TextField } from "@/features/sections/components/fields/TextField";
import { ImageField } from "@/features/sections/components/fields/ImageField";

import { VisibilityField } from "./VisibilityField";

export function OverviewFields({ disabled }) {
  return (
    <div className="space-y-5">
      <VisibilityField
        name="overview.isVisible"
        disabled={disabled}
      />

      <TextField name="overview.label" label="Section label" disabled={disabled} />
      <TextField
        name="overview.heading"
        label="Overview Heading"
        disabled={disabled}
      />

      <TextField
        name="overview.description"
        label="Overview Description"
        multiline
        disabled={disabled}
      />

      <ImageField
        name="overview.image"
        label="Primary Image"
        folder="services"
        disabled={disabled}
      />

      <ImageField
        name="overview.secondaryImage"
        label="Secondary Image"
        folder="services"
        disabled={disabled}
      />
    </div>
  );
}
