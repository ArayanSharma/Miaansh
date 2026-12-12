import {
  Controller,
  useFieldArray,
  useFormContext,
} from "react-hook-form";

import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

import { FilterSelect } from "@/shared/components/FilterSelect";

import { TextField } from "./TextField";

import {
  DEFAULT_BUTTON,
  BUTTON_VARIANTS,
  LINK_TARGETS,
} from "../../constants/section.constants";

export function ButtonsField({
  name = "content.buttons",
  disabled,
}) {
  const { control } = useFormContext();

  const { fields, append, remove } = useFieldArray({
    control,
    name,
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label>Section Buttons</Label>

        <span className="text-xs text-muted-foreground">
          {fields.length}/3
        </span>
      </div>

      {fields.map((item, index) => (
        <div
          key={item.id}
          className="space-y-4 rounded-lg border p-4"
        >
          <div className="flex items-center justify-between">
            <p className="font-medium">
              Button {index + 1}
            </p>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              disabled={disabled}
              aria-label={`Remove button ${index + 1}`}
              onClick={() => remove(index)}
            >
              <Trash2 className="size-4 text-red-600" />
            </Button>
          </div>

          <TextField
            name={`${name}.${index}.label`}
            label="Button Label"
            disabled={disabled}
            required
          />

          <TextField
            name={`${name}.${index}.href`}
            label="Button Link"
            placeholder="/request-charter"
            disabled={disabled}
            required
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Controller
              name={`${name}.${index}.variant`}
              control={control}
              render={({ field }) => (
                <div className="space-y-2">
                  <Label>Button Variant</Label>

                  <FilterSelect
                    value={field.value}
                    onChange={field.onChange}
                    options={BUTTON_VARIANTS}
                    disabled={disabled}
                  />
                </div>
              )}
            />

            <Controller
              name={`${name}.${index}.target`}
              control={control}
              render={({ field }) => (
                <div className="space-y-2">
                  <Label>Open In</Label>

                  <FilterSelect
                    value={field.value}
                    onChange={field.onChange}
                    options={LINK_TARGETS}
                    disabled={disabled}
                  />
                </div>
              )}
            />
          </div>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        disabled={disabled || fields.length >= 3}
        onClick={() => append({ ...DEFAULT_BUTTON })}
      >
        <Plus className="size-4" />
        Add Button
      </Button>
    </div>
  );
}
