import { TextField } from "./fields/TextField";

export function SectionFields({
  disabled,
  prefix = "content",
}) {
  return (
    <div className="space-y-4">
      <TextField
        name={`${prefix}.heading`}
        label="Heading"
        disabled={disabled}
      />

      <TextField
        name={`${prefix}.subheading`}
        label="Subheading"
        disabled={disabled}
      />

      <TextField
        name={`${prefix}.description`}
        label="Description"
        multiline
        disabled={disabled}
      />
    </div>
  );
}
