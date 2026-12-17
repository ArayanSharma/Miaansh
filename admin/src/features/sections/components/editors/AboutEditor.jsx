import { useFormContext } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FilterSelect } from "@/shared/components/FilterSelect";
import { FEATURE_ICON_OPTIONS } from "../../constants/section.constants";

import { Plus, X } from "lucide-react";

import { SectionFields } from "../SectionFields";
import { ImageField } from "../fields/ImageField";
import { ButtonsField } from "../fields/ButtonsField";

import { MultipleImagesField } from "../fields/MultipleImagesField";

export function AboutEditor({ disabled, pageKey, sectionKey }) {
  const { watch, setValue } = useFormContext();

  if (pageKey === "contact") {
    return (
      <div className="space-y-5">
        <SectionFields disabled={disabled} />
        {sectionKey !== "office-location" && <ImageField name="content.image" label="Section image" disabled={disabled} />}
        <p className="text-sm text-muted-foreground">Manage contact details, map and social links in Settings.</p>
      </div>
    );
  }

  const highlights = watch("content.highlights") || [];

  const updateHighlights = (values) => {
    setValue("content.highlights", values, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const updateHighlight = (index, updates) => {
    updateHighlights(highlights.map((value, position) => {
      if (position !== index) return value;
      const current = typeof value === "string" ? { title: value, icon: null } : value;
      return { ...current, ...updates };
    }));
  };

  return (
    <div className="space-y-6">
      <SectionFields disabled={disabled} />

      <ImageField
        name="content.image"
        label="Primary Image"
        disabled={disabled}
      />

      <ImageField
        name="content.secondaryImage"
        label="Secondary Image"
        disabled={disabled}
      />

      <MultipleImagesField
        name="content.images"
        label="Additional Images"
        maxSelection={5}
        disabled={disabled}
      />

      <div className="space-y-3">
        <h3 className="font-semibold">Highlights</h3>

        {highlights.map((item, index) => (
          <div key={index} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
            <Input
              value={typeof item === "string" ? item : item.title}
              aria-label={`Highlight ${index + 1}`}
              disabled={disabled}
              maxLength={200}
              placeholder="Enter highlight"
              onChange={(event) => updateHighlight(index, { title: event.target.value })}
            />
            <FilterSelect
              value={item.icon || "none"}
              onChange={(icon) => updateHighlight(index, { icon: icon === "none" ? null : icon })}
              options={[{ label: "No icon", value: "none" }, ...FEATURE_ICON_OPTIONS]}
              placeholder="Highlight icon"
              disabled={disabled}
            />

            <Button
              type="button"
              variant="ghost"
              size="icon"
              disabled={disabled}
              aria-label={`Remove highlight ${index + 1}`}
              onClick={() =>
                updateHighlights(
                  highlights.filter((_, i) => i !== index)
                )
              }
            >
              <X className="size-4" />
            </Button>
            <Textarea
              className="col-span-full"
              aria-label={`Highlight ${index + 1} description`}
              placeholder="Highlight description"
              value={item.description || ""}
              maxLength={1000}
              disabled={disabled}
              onChange={(event) => updateHighlight(index, { description: event.target.value })}
            />
          </div>
        ))}

        <Button
          type="button"
          variant="outline"
          disabled={disabled || highlights.length >= 10}
          onClick={() =>
            updateHighlights([...highlights, ""])
          }
        >
          <Plus className="size-4" />
          Add Highlight
        </Button>
      </div>

      <ButtonsField disabled={disabled} />
    </div>
  );
}
