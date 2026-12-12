import { Controller, useFormContext } from "react-hook-form";

import { Label } from "@/components/ui/label";

import { FilterSelect } from "@/shared/components/FilterSelect";

import { TextField } from "@/features/sections/components/fields/TextField";

import { BANNER_PLACEMENT_OPTIONS } from "../constants/banner.constants";

export function BannerGeneralFields({ disabled }) {
  const { control } = useFormContext();

  return (
    <div className="space-y-5">
      <TextField
        name="name"
        label="Banner Name"
        required
        disabled={disabled}
      />

      <Controller
        name="placement"
        control={control}
        render={({ field, fieldState }) => (
          <div className="space-y-2">
            <Label>Banner Placement</Label>

            <FilterSelect
              value={field.value}
              onChange={field.onChange}
              options={BANNER_PLACEMENT_OPTIONS}
              disabled={disabled}
            />

            {fieldState.error && (
              <p className="text-sm text-red-600">
                {fieldState.error.message}
              </p>
            )}
          </div>
        )}
      />

      <TextField
        name="heading"
        label="Banner Heading"
        disabled={disabled}
      />

      <TextField
        name="subheading"
        label="Subheading"
        disabled={disabled}
      />

      <TextField
        name="description"
        label="Description"
        multiline
        disabled={disabled}
      />

      <TextField
        name="order"
        label="Display Order"
        type="number"
        disabled={disabled}
      />
    </div>
  );
}
