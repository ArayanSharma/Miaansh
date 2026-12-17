import {
  Controller,
  useFieldArray,
  useFormContext,
} from "react-hook-form";

import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { FormField } from "@/shared/components/FormField";
import { FilterSelect } from "@/shared/components/FilterSelect";

import { FEATURE_ICON_OPTIONS } from "@/features/sections/constants/section.constants";

import { TextField } from "@/features/sections/components/fields/TextField";
import { ImageField } from "@/features/sections/components/fields/ImageField";

import { VisibilityField } from "./VisibilityField";

export function FeatureItemsFields({
  name,
  label,
  disabled,
}) {
  const { control, register } = useFormContext();

  const { fields, append, remove, move } = useFieldArray({
    control,
    name: `${name}.items`,
  });

  return (
    <div className="space-y-5">
      <VisibilityField
        name={`${name}.isVisible`}
        disabled={disabled}
      />

      <TextField
        name={`${name}.heading`}
        label={`${label} Heading`}
        disabled={disabled}
      />

      <TextField
        name={`${name}.description`}
        label="Section Description"
        multiline
        disabled={disabled}
      />

      {fields.map((field, index) => (
        <div
          key={field.id}
          className="space-y-4 rounded-lg border p-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-medium">
              Item {index + 1}
            </h3>

            <div className="flex gap-1">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Move item up"
                disabled={disabled || index === 0}
                onClick={() => move(index, index - 1)}
              >
                <ArrowUp className="size-4" />
              </Button>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Move item down"
                disabled={
                  disabled || index === fields.length - 1
                }
                onClick={() => move(index, index + 1)}
              >
                <ArrowDown className="size-4" />
              </Button>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Remove item"
                disabled={disabled}
                onClick={() => remove(index)}
              >
                <Trash2 className="size-4 text-red-600" />
              </Button>
            </div>
          </div>

          <TextField
            name={`${name}.items.${index}.title`}
            label="Item Title"
            required
            disabled={disabled}
          />

          <TextField
            name={`${name}.items.${index}.description`}
            label="Description"
            multiline
            disabled={disabled}
          />

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" disabled={disabled} {...register(`${name}.items.${index}.isVisible`)} />
            Show item
          </label>
          {name === "options" && <>
            <TextField name={`options.items.${index}.href`} label="Destination (service path or HTTPS URL)" disabled={disabled} />
            <TextField name={`options.items.${index}.linkLabel`} label="Link label" disabled={disabled} />
          </>}
          {name !== "options" && <Controller
            name={`${name}.items.${index}.icon`}
            control={control}
            render={({ field: iconField, fieldState }) => (
              <FormField
                label="Icon"
                htmlFor={`${name}.items.${index}.icon`}
                error={fieldState.error?.message}
              >
                <FilterSelect
                  value={iconField.value || "CheckCircle"}
                  onChange={iconField.onChange}
                  options={FEATURE_ICON_OPTIONS}
                  placeholder="Select icon"
                  disabled={disabled}
                  className="sm:w-full"
                />
              </FormField>
            )}
          />}

          <ImageField
            name={`${name}.items.${index}.image`}
            label="Item Image"
            folder="services"
            disabled={disabled}
          />
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        disabled={disabled || fields.length >= 20}
        onClick={() =>
          append({
            title: "",
            description: "",
            icon: "CheckCircle",
            image: null,
            isVisible: true,
          })
        }
      >
        <Plus className="size-4" />
        Add Item
      </Button>
    </div>
  );
}
