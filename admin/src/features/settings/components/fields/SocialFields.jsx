import { TextField } from
  "@/features/sections/components/fields/TextField";

const SOCIAL_FIELDS = [
  { name: "facebook", label: "Facebook" },
  { name: "instagram", label: "Instagram" },
  { name: "linkedin", label: "LinkedIn" },
  { name: "youtube", label: "YouTube" },
  { name: "x", label: "X (Twitter)" },
];

export function SocialFields({ disabled }) {
  return (
    <div className="space-y-5">

      {SOCIAL_FIELDS.map(({ name, label }) => (
        <TextField
          key={name}
          name={name}
          label={`${label} URL`}
          placeholder="https://..."
          disabled={disabled}
        />
      ))}

      <p className="text-sm text-muted-foreground">
        Empty social links will be hidden on the website.
      </p>

    </div>
  );
}
