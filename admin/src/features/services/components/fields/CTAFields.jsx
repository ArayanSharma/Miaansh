import { TextField } from "@/features/sections/components/fields/TextField";
import { ImageField } from "@/features/sections/components/fields/ImageField";
import { ButtonsField } from "@/features/sections/components/fields/ButtonsField";

import { VisibilityField } from "./VisibilityField";

export function CTAFields({ disabled }) {
  return (
    <div className="space-y-5">
      <VisibilityField
        name="cta.isVisible"
        disabled={disabled}
      />

      <TextField
        name="cta.heading"
        label="CTA Heading"
        disabled={disabled}
      />

      <TextField
        name="cta.description"
        label="CTA Description"
        multiline
        disabled={disabled}
      />

      <ImageField
        name="cta.backgroundImage"
        label="Background Image"
        folder="services"
        disabled={disabled}
      />

      <ImageField name="cta.mobileImage" label="Mobile background" folder="services" disabled={disabled} />
      <ButtonsField
        name="cta.buttons"
        disabled={disabled}
      />
    </div>
  );
}
