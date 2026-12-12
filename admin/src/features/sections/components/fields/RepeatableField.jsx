import {
  useFieldArray,
  useFormContext,
} from "react-hook-form";

import {
  Plus,
  Trash2,
  ChevronUp,
  ChevronDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export function RepeatableField({
  name,
  label,
  defaultItem,
  maxItems = 20,
  disabled,
  renderItem,
}) {
  const { control } = useFormContext();

  const { fields, append, remove, move } = useFieldArray({
    control,
    name,
  });

  return (
    <div className="space-y-4">
      <h3 className="font-semibold">
        {label} ({fields.length}/{maxItems})
      </h3>

      {fields.map((field, index) => (
        <div
          key={field.id}
          className="space-y-4 rounded-lg border p-4"
        >
          <div className="flex items-center justify-between">
            <p className="font-medium">Item {index + 1}</p>

            <div className="flex gap-1">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Move item up"
                disabled={disabled || index === 0}
                onClick={() => move(index, index - 1)}
              >
                <ChevronUp className="size-4" />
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
                <ChevronDown className="size-4" />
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

          {renderItem(`${name}.${index}`, index)}
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        disabled={disabled || fields.length >= maxItems}
        onClick={() => append(structuredClone(defaultItem))}
      >
        <Plus className="size-4" />
        Add Item
      </Button>
    </div>
  );
}
