import { useWatch } from "react-hook-form";

import { TextField } from
  "@/features/sections/components/fields/TextField";

import { BooleanField } from
  "@/features/sections/components/fields/BooleanField";

export function HeaderFields({ disabled }) {
  const showCTA = useWatch({
    name: "showCTA",
  });

  return (
    <div className="space-y-5">

      <BooleanField
        name="showNavigation"
        label="Show Navigation"
        description="Display published navigation pages."
        disabled={disabled}
      />

      <BooleanField
        name="showCTA"
        label="Show Header CTA"
        description="Display the charter request button."
        disabled={disabled}
      />

      <TextField
        name="ctaText"
        label="CTA Button Text"
        disabled={disabled || !showCTA}
      />

      <TextField
        name="ctaLink"
        label="CTA Button Link"
        placeholder="/request-charter"
        disabled={disabled || !showCTA}
      />

    </div>
  );
}
