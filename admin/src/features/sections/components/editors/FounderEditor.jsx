import { TextField } from "../fields/TextField";
import { ImageField } from "../fields/ImageField";

export function FounderEditor({ disabled }) {
  return (
    <div className="space-y-5">
      <TextField
        name="content.heading"
        label="Section Heading"
        multiline
        disabled={disabled}
      />

      <TextField
        name="content.subheading"
        label="Subheading"
        disabled={disabled}
      />

      <TextField
        name="content.name"
        label="Founder Name"
        disabled={disabled}
      />

      <TextField
        name="content.designation"
        label="Designation"
        disabled={disabled}
      />

      <TextField
        name="content.biography"
        label="Biography"
        multiline
        disabled={disabled}
      />

      <TextField
        name="content.quote"
        label="Founder Quote"
        multiline
        disabled={disabled}
      />

      <ImageField
        name="content.image"
        label="Founder Portrait"
        disabled={disabled}
      />
    </div>
  );
}
