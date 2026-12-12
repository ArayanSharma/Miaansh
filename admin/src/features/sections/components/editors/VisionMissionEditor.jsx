import { SectionFields } from "../SectionFields";
import { TextField } from "../fields/TextField";
import { ImageField } from "../fields/ImageField";

export function VisionMissionEditor({ disabled }) {
  return (
    <div className="space-y-6">
      <SectionFields disabled={disabled} />

      {["vision", "mission"].map((type) => (
        <div
          key={type}
          className="space-y-4 rounded-lg border p-4"
        >
          <h3 className="font-semibold capitalize">
            Our {type}
          </h3>

          <TextField
            name={`content.${type}.title`}
            label="Title"
            disabled={disabled}
          />

          <TextField
            name={`content.${type}.description`}
            label="Description"
            multiline
            disabled={disabled}
          />

          <ImageField
            name={`content.${type}.image`}
            label="Image"
            disabled={disabled}
          />
        </div>
      ))}
    </div>
  );
}
