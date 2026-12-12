import { TextField } from
  "@/features/sections/components/fields/TextField";

export function GeneralFields({ disabled }) {
  return (
    <div className="space-y-5">

      <TextField
        name="siteName"
        label="Website Name"
        required
        disabled={disabled}
      />

      <TextField
        name="tagline"
        label="Website Tagline"
        placeholder="Enter website tagline"
        disabled={disabled}
      />

      <TextField
        name="description"
        label="Website Description"
        multiline
        disabled={disabled}
      />

    </div>
  );
}
