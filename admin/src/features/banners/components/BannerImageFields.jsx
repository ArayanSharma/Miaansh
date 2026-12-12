import { ImageField } from "@/features/sections/components/fields/ImageField";

export function BannerImageFields({ disabled }) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <ImageField
          name="desktopImage"
          label="Desktop Banner Image *"
          folder="banners"
          disabled={disabled}
        />

        <p className="text-xs text-muted-foreground">
          Recommended size: 1920 × 800 pixels. Maximum
          upload size: 5 MB.
        </p>
      </div>

      <div className="space-y-2">
        <ImageField
          name="mobileImage"
          label="Mobile Banner Image"
          folder="banners"
          disabled={disabled}
        />

        <p className="text-xs text-muted-foreground">
          Optional. Desktop image will be used when a mobile
          image is unavailable.
        </p>
      </div>
      <ImageField
        name="foregroundImage"
        label="Foreground Image (Transparent PNG or WebP)"
        folder="banners"
        disabled={disabled}
      />
    </div>
  );
}
