import { FileText } from "lucide-react";

import { TextField } from
  "@/features/sections/components/fields/TextField";

export function LegalFields({ disabled }) {
  return (
    <div className="space-y-6">

      <div className="flex items-start gap-3 rounded-lg border p-4">

        <FileText className="mt-1 size-5 shrink-0" />

        <p className="text-sm text-muted-foreground">
          Enter company-approved legal content.
          These documents will be publicly accessible
          on the website.
        </p>

      </div>

      <TextField
        name="privacyPolicyUrl"
        label="Approved privacy policy URL (optional)"
        placeholder="https://..."
        disabled={disabled}
      />

      <TextField
        name="privacyPolicy"
        label="Privacy Policy"
        multiline
        disabled={disabled}
      />

      <TextField
        name="termsAndConditions"
        label="Terms and Conditions"
        multiline
        disabled={disabled}
      />

    </div>
  );
}
