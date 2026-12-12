import { ImageField } from
  "@/features/sections/components/fields/ImageField";

export function BrandingFields({ disabled }) {
  return (
    <div className="space-y-6">

      <div className="grid gap-5 md:grid-cols-2">

        <ImageField
          name="logo"
          label="Website Logo"
          folder="settings"
          disabled={disabled}
        />

        <ImageField
          name="footerLogo"
          label="Footer Logo"
          folder="settings"
          disabled={disabled}
        />

      </div>

      <ImageField
        name="favicon"
        label="Website Favicon"
        folder="settings"
        disabled={disabled}
      />

      <p className="text-sm text-muted-foreground">
        Use a square PNG image for the favicon.
      </p>

    </div>
  );
}
