import { TextField } from
  "@/features/sections/components/fields/TextField";

import { RepeatableField } from
  "@/features/sections/components/fields/RepeatableField";

export function ContactFields({ disabled }) {
  return (
    <div className="space-y-6">

      <RepeatableField
        name="phones"
        label="Phone Numbers"
        defaultItem={{
          label: "",
          number: "",
        }}
        maxItems={5}
        disabled={disabled}
        renderItem={(prefix) => (
          <div className="grid gap-4 md:grid-cols-2">

            <TextField
              name={`${prefix}.label`}
              label="Label"
              placeholder="Sales / Office"
              required
              disabled={disabled}
            />

            <TextField
              name={`${prefix}.number`}
              label="Phone Number"
              type="tel"
              placeholder="+91XXXXXXXXXX"
              required
              disabled={disabled}
            />

          </div>
        )}
      />

      <RepeatableField
        name="emails"
        label="Email Addresses"
        defaultItem={{
          label: "",
          email: "",
        }}
        maxItems={5}
        disabled={disabled}
        renderItem={(prefix) => (
          <div className="grid gap-4 md:grid-cols-2">

            <TextField
              name={`${prefix}.label`}
              label="Label"
              placeholder="Support / Enquiries"
              required
              disabled={disabled}
            />

            <TextField
              name={`${prefix}.email`}
              label="Email Address"
              type="email"
              required
              disabled={disabled}
            />

          </div>
        )}
      />

      <TextField
        name="whatsapp"
        label="WhatsApp Number"
        type="tel"
        placeholder="+91XXXXXXXXXX"
        disabled={disabled}
      />

    </div>
  );
}
