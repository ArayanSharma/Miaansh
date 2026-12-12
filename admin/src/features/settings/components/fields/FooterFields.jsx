import { Controller, useFormContext } from
  "react-hook-form";

import { Input } from "@/components/ui/input";
import { FormField } from "@/shared/components/FormField";

import { TextField } from
  "@/features/sections/components/fields/TextField";

import { BooleanField } from
  "@/features/sections/components/fields/BooleanField";

import { RepeatableField } from
  "@/features/sections/components/fields/RepeatableField";

function QuickLinkFields({ prefix, disabled }) {
  const {
    register,
    control,
    getFieldState,
    formState,
  } = useFormContext();

  const orderName = `${prefix}.order`;

  return (
    <div className="space-y-4">

      <div className="grid gap-4 md:grid-cols-2">

        <TextField
          name={`${prefix}.label`}
          label="Link Label"
          required
          disabled={disabled}
        />

        <TextField
          name={`${prefix}.href`}
          label="Link URL"
          required
          disabled={disabled}
        />

        <FormField label="Open Link">

          <select
            className="h-10 w-full rounded-md border bg-background px-3"
            disabled={disabled}
            {...register(`${prefix}.target`)}
          >
            <option value="_self">Same Tab</option>
            <option value="_blank">New Tab</option>
          </select>

        </FormField>

        <Controller
          name={orderName}
          control={control}
          render={({ field }) => (
            <FormField
              label="Display Order"
              error={
                getFieldState(
                  orderName,
                  formState
                ).error?.message
              }
            >
              <Input
                type="number"
                min={0}
                max={1000}
                value={field.value ?? ""}
                disabled={disabled}
                onBlur={field.onBlur}
                onChange={(event) =>
                  field.onChange(
                    event.target.value === ""
                      ? undefined
                      : Number(event.target.value)
                  )
                }
              />
            </FormField>
          )}
        />

      </div>

      <BooleanField
        name={`${prefix}.isVisible`}
        label="Visible"
        disabled={disabled}
      />

    </div>
  );
}

export function FooterFields({ disabled }) {
  return (
    <div className="space-y-6">

      <TextField
        name="description"
        label="Footer Description"
        multiline
        disabled={disabled}
      />

      <TextField
        name="copyrightText"
        label="Copyright Text"
        disabled={disabled}
      />

      <BooleanField
        name="showSocialLinks"
        label="Show Social Media Links"
        disabled={disabled}
      />

      <BooleanField
        name="showContactInfo"
        label="Show Contact Information"
        disabled={disabled}
      />

      <RepeatableField
        name="quickLinks"
        label="Footer Quick Links"
        defaultItem={{
          label: "",
          href: "/",
          target: "_self",
          isVisible: true,
          order: 0,
        }}
        maxItems={20}
        disabled={disabled}
        renderItem={(prefix) => (
          <QuickLinkFields
            prefix={prefix}
            disabled={disabled}
          />
        )}
      />

    </div>
  );
}
