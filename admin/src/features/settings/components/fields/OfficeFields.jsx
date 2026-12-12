import { TextField } from
  "@/features/sections/components/fields/TextField";

export function OfficeFields({ disabled }) {
  return (
    <div className="space-y-5">

      <TextField
        name="address"
        label="Office Address"
        multiline
        disabled={disabled}
      />

      <div className="grid gap-4 md:grid-cols-2">

        <TextField
          name="city"
          label="City"
          disabled={disabled}
        />

        <TextField
          name="state"
          label="State"
          disabled={disabled}
        />

        <TextField
          name="country"
          label="Country"
          disabled={disabled}
        />

        <TextField
          name="postalCode"
          label="Postal Code"
          disabled={disabled}
        />

      </div>

      <TextField
        name="businessHours"
        label="Business Hours"
        multiline
        disabled={disabled}
      />

      <TextField
        name="mapUrl"
        label="Google Maps URL"
        placeholder="https://..."
        disabled={disabled}
      />

    </div>
  );
}
