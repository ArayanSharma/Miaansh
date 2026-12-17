import { useState } from "react";

import { FormProvider, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";

import { Card, CardContent } from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { SubmitButton } from "@/shared/components/SubmitButton";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { getValidationErrors } from "@/shared/utils/getValidationErrors";

import { PageGeneralFields } from "./PageGeneralFields";
import { PageBannerFields } from "./PageBannerFields";
import { PageSeoFields } from "./PageSeoFields";

import { pageSchema } from "../schemas/page.schema";

import {
  normalizePageValues,
  buildPagePayload,
} from "../utils/page.utils";

export function PageForm({ page, onSubmit, onCancel, initialTab = "general" }) {
  const [activeTab, setActiveTab] = useState(initialTab);

  const methods = useForm({
    resolver: zodResolver(pageSchema),

    defaultValues: normalizePageValues(page),

    shouldUnregister: false,
  });

  const {
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isDirty },
  } = methods;

  const submitForm = async (data) => {
    try {
      const payload = buildPagePayload(data, page);

      const updatedPage = await onSubmit(payload);

      reset(normalizePageValues(updatedPage));
    } catch (error) {
      const issues = getValidationErrors(error);
      const firstField = issues[0]?.field;

      if (firstField) {
        if (firstField === "banner" || firstField.startsWith("banner.")) setActiveTab("banner");
        else if (firstField === "seo" || firstField.startsWith("seo.")) setActiveTab("seo");
        else if (firstField !== "root.server") setActiveTab("general");
      }

      for (const { field, message } of issues) {
        if (field !== "root.server") setError(field, { type: "server", message });
      }

      setError("root.server", {
        type: "server",
        message: issues.length
          ? issues.map(({ field, message }) => field === "root.server" ? message : `${field}: ${message}`).join("\n")
          : getErrorMessage(error),
      });
    }
  };

  const handleInvalid = (validationErrors) => {
    const generalFields = [
      "title",
      "slug",
      "description",
      "order",
      "showInNavigation",
    ];

    if (
      generalFields.some((field) => validationErrors[field])
    ) {
      setActiveTab("general");
    } else if (validationErrors.banner) {
      setActiveTab("banner");
    } else if (validationErrors.seo) {
      setActiveTab("seo");
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(submitForm, handleInvalid)}
        className="space-y-6"
      >
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 sm:max-w-md">
            <TabsTrigger value="general">General</TabsTrigger>

            <TabsTrigger value="banner">Banner</TabsTrigger>

            <TabsTrigger value="seo">
              SEO Settings
            </TabsTrigger>
          </TabsList>

          <Card className="mt-4">
            <CardContent className="p-5 sm:p-6">
              <TabsContent value="general">
                <PageGeneralFields
                  page={page}
                  disabled={isSubmitting}
                />
              </TabsContent>

              <TabsContent value="banner">
                <PageBannerFields contact={page.pageKey === "contact"} gallery={page.pageKey === "gallery"} disabled={isSubmitting} />
              </TabsContent>

              <TabsContent value="seo">
                <PageSeoFields disabled={isSubmitting} />
              </TabsContent>
            </CardContent>
          </Card>
        </Tabs>

        {errors.root?.server && (
          <p
            role="alert"
            className="whitespace-pre-line rounded-lg bg-red-50 p-3 text-sm text-red-700"
          >
            {errors.root.server.message}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-white p-4">
          <p className="text-sm text-muted-foreground">
            {isDirty
              ? "You have unsaved changes."
              : "No unsaved changes."}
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
              Save Changes
            </SubmitButton>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
