import { Controller, useFormContext } from "react-hook-form";

import { FormField } from "@/shared/components/FormField";
import { FilterSelect } from "@/shared/components/FilterSelect";

import { SectionFields } from "../SectionFields";
import { TextField } from "../fields/TextField";
import { ImageField } from "../fields/ImageField";

import { RepeatableField } from "../fields/RepeatableField";

import {
  DEFAULT_FEATURE,
  FEATURE_ICON_OPTIONS,
} from "../../constants/section.constants";

export function FeaturesEditor({ disabled }) {
  const { control } = useFormContext();

  return (
    <div className="space-y-6">
      <SectionFields disabled={disabled} />
      <ImageField name="content.image" label="Main Section Image" disabled={disabled} />

      <RepeatableField
        name="content.items"
        label="Features"
        defaultItem={DEFAULT_FEATURE}
        maxItems={20}
        disabled={disabled}
        renderItem={(prefix) => (
          <>
            <TextField
              name={`${prefix}.title`}
              label="Feature Title"
              disabled={disabled}
              required
            />

            <TextField
              name={`${prefix}.description`}
              label="Description"
              multiline
              disabled={disabled}
            />

            <Controller
              name={`${prefix}.icon`}
              control={control}
              render={({ field, fieldState }) => (
                <FormField
                  label="Icon"
                  htmlFor={`${prefix}.icon`}
                  error={fieldState.error?.message}
                >
                  <FilterSelect
                    value={field.value || "CheckCircle"}
                    onChange={field.onChange}
                    options={FEATURE_ICON_OPTIONS}
                    placeholder="Select icon"
                    disabled={disabled}
                    className="sm:w-full"
                  />
                </FormField>
              )}
            />

            <ImageField
              name={`${prefix}.image`}
              label="Feature Image"
              disabled={disabled}
            />
          </>
        )}
      />
    </div>
  );
}
