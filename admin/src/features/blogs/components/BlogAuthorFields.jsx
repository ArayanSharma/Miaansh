import { TextField } from "@/features/sections/components/fields/TextField";

import { ImageField } from "@/features/sections/components/fields/ImageField";

export function BlogAuthorFields({ disabled }) {
  return (
    <div className="space-y-4">
      <TextField
        name="author.name"
        label="Author Name"
        required
        disabled={disabled}
      />

      <TextField
        name="author.designation"
        label="Designation"
        disabled={disabled}
      />

      <ImageField
        name="author.avatar"
        label="Author Avatar"
        folder="blogs"
        disabled={disabled}
      />
    </div>
  );
}
