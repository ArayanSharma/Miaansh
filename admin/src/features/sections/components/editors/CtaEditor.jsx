import { SectionFields } from "../SectionFields";
import { ImageField } from "../fields/ImageField";
import { ButtonsField } from "../fields/ButtonsField";

export function CtaEditor({ disabled }) {
  return (
    <div className="space-y-6">
      <SectionFields disabled={disabled} />

      <ImageField
        name="content.backgroundImage"
        label="CTA Background Image"
        disabled={disabled}
      />

      <ButtonsField disabled={disabled} />
    </div>
  );
}
