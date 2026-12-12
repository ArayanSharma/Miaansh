import { TextField } from "@/features/sections/components/fields/TextField";
import { ImageField } from "@/features/sections/components/fields/ImageField";
import { ButtonsField } from "@/features/sections/components/fields/ButtonsField";

import { VisibilityField } from "./VisibilityField";

export function BannerFields({ disabled }) {
  return (
    <div className="space-y-5">
      <VisibilityField
        name="banner.isVisible"
        disabled={disabled}
      />

      <TextField
        name="banner.heading"
        label="Banner Heading"
        disabled={disabled}
      />

      <TextField
        name="banner.subheading"
        label="Subheading"
        disabled={disabled}
      />

      <TextField
        name="banner.description"
        label="Description"
        multiline
        disabled={disabled}
      />

      <ImageField
        name="banner.image"
        label="Desktop Banner Image"
        folder="services"
        disabled={disabled}
      />

      <ImageField
        name="banner.mobileImage"
        label="Mobile Banner Image"
        folder="services"
        disabled={disabled}
      />

      <ButtonsField
        name="banner.buttons"
        disabled={disabled}
      />
    </div>
  );
}
