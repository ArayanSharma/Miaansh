import { SectionFields } from "../SectionFields";
import { TextField } from "../fields/TextField";
import { ImageField } from "../fields/ImageField";

export function FormSectionEditor({ disabled }) {
  return (
    <div className="space-y-5">
      <SectionFields disabled={disabled} />

      <ImageField
        name="content.image"
        label="Form Section Image"
        disabled={disabled}
      />

      <TextField
        name="content.submitButtonText"
        label="Submit Button Text"
        disabled={disabled}
      />

      <TextField
        name="content.successMessage"
        label="Success Message"
        multiline
        disabled={disabled}
      />

      <TextField
        name="content.privacyText"
        label="Privacy Information"
        multiline
        disabled={disabled}
      />
    </div>
  );
}
