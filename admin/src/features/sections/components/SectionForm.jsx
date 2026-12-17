import { useEffect } from "react";
import { z } from "zod";

import { FormProvider, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";

import { SubmitButton } from "@/shared/components/SubmitButton";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { applyValidationErrors } from "@/shared/utils/getValidationErrors";

import { getSectionConfig } from "../registry/section.registry";

import { normalizeSectionContent } from "../utils/section.utils";

function DynamicSectionForm({
  section,
  config,
  focusField,
  onSubmit,
  onCancel,
}) {
  const { Editor, schema } = config;

  const formSchema = z.object({
    content: schema,
  });

  const methods = useForm({
    resolver: zodResolver(formSchema),

    defaultValues: {
      content: normalizeSectionContent(
        section.content || {}
      ),
    },

    shouldUnregister: false,
  });

  const {
    handleSubmit,
    setError,
    setFocus,
    formState: { errors, isSubmitting, isDirty },
  } = methods;

  useEffect(() => {
    if (!focusField) return;
    const frame = requestAnimationFrame(() => setFocus(focusField));
    return () => cancelAnimationFrame(frame);
  }, [focusField, setFocus]);

  const submitForm = async (data) => {
    try {
      await onSubmit(data);
    } catch (error) {
      applyValidationErrors(error, setError);

      setError("root.server", {
        type: "server",
        message: getErrorMessage(error),
      });
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(submitForm)}
        className="space-y-6"
      >
        <Editor
          pageKey={section.page?.pageKey}
          sectionKey={section.sectionKey}
          selectedArticles={section.selectedArticles}
          sectionType={section.type}
          disabled={isSubmitting}
        />

        {errors.root?.server && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
          >
            {errors.root.server.message}
          </p>
        )}

        {errors.content && (
          <p role="alert" className="text-sm text-red-600">
            Please check the section content fields.
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
          <p className="text-xs text-muted-foreground">
            {isDirty
              ? "Unsaved changes"
              : "No unsaved changes"}
          </p>

          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting}
              onClick={() => {
                if (
                  !isDirty ||
                  window.confirm("Discard unsaved changes?")
                ) {
                  onCancel();
                }
              }}
            >
              Cancel
            </Button>

            <SubmitButton
              loading={isSubmitting}
              disabled={!isDirty}
              loadingText="Saving..."
            >
              Save Section
            </SubmitButton>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}

export function SectionForm(props) {
  const config = getSectionConfig(props.section.type);

  if (!config) {
    return (
      <p className="text-sm text-red-600">
        Unsupported section type: {props.section.type}
      </p>
    );
  }

  return (
    <DynamicSectionForm
      key={props.section._id}
      config={config}
      {...props}
    />
  );
}
