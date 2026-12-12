import { SectionFields } from "../SectionFields";
import { ImageField } from "../fields/ImageField";
import { ButtonsField } from "../fields/ButtonsField";

export function HeroEditor({ disabled }) {
  return (
    <div className="space-y-6">
      <SectionFields disabled={disabled} />

      <ImageField
        name="content.image"
        label="Hero Image"
        folder="banners"
        disabled={disabled}
      />

      <ButtonsField disabled={disabled} />
    </div>
  );
}
