import { useState } from "react";

import { FormProvider, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";

import { SubmitButton } from "@/shared/components/SubmitButton";
import { getErrorMessage } from "@/shared/utils/getErrorMessage";
import { applyValidationErrors } from "@/shared/utils/getValidationErrors";

import { GeneralFields } from "./fields/GeneralFields";
import { BannerFields } from "./fields/BannerFields";
import { OverviewFields } from "./fields/OverviewFields";
import { FeatureItemsFields } from "./fields/FeatureItemsFields";
import { GalleryFields } from "./fields/GalleryFields";
import { CTAFields } from "./fields/CTAFields";
import { SEOFields } from "./fields/SEOFields";
import { PublishingFields } from "./fields/PublishingFields";

import { RelatedServicesField } from "./RelatedServicesField";

import { SERVICE_TABS } from "../constants/service.constants";
import { serviceSchema } from "../schemas/service.schema";

import {
  normalizeServiceValues,
  buildServicePayload,
} from "../utils/service.utils";

const FIELD_TAB_MAP = {
  title: "general",
  slug: "general",
  shortDescription: "general",
  thumbnail: "general",
  banner: "banner",
  overview: "overview",
  applications: "applications",
  benefits: "benefits",
  gallery: "gallery",
  cta: "cta",
  relatedServices: "related",
  seo: "seo",
  status: "publishing",
  isFeatured: "publishing",
  order: "publishing",
};

export function ServiceForm({
  service,
  onSubmit,
  onCancel,
}) {
  const [activeTab, setActiveTab] = useState("general");

  const methods = useForm({
    resolver: zodResolver(serviceSchema),
    defaultValues: normalizeServiceValues(service),
    shouldUnregister: false,
    shouldFocusError: false,
  });

  const {
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isDirty },
  } = methods;

  const submitForm = async (values) => {
    try {
      await onSubmit(buildServicePayload(values));
    } catch (error) {
      applyValidationErrors(error, setError);

      setError("root.server", {
        type: "server",
        message: getErrorMessage(error),
      });
    }
  };

  const handleInvalid = (validationErrors) => {
    const firstField = Object.keys(validationErrors)[0];

    setActiveTab(FIELD_TAB_MAP[firstField] || "general");
  };

  const renderFields = () => {
    const props = {
      disabled: isSubmitting,
    };

    switch (activeTab) {
      case "general":
        return <GeneralFields {...props} />;

      case "banner":
        return <BannerFields {...props} />;

      case "overview":
        return <OverviewFields {...props} />;

      case "applications":
        return (
          <FeatureItemsFields
            key="applications"
            name="applications"
            label="Applications"
            {...props}
          />
        );

      case "benefits":
        return (
          <FeatureItemsFields
            key="benefits"
            name="benefits"
            label="Benefits"
            {...props}
          />
        );

      case "gallery":
        return <GalleryFields {...props} />;

      case "cta":
        return <CTAFields {...props} />;

      case "related":
        return (
          <RelatedServicesField
            currentServiceId={service?._id}
            {...props}
          />
        );

      case "seo":
        return <SEOFields {...props} />;

      case "publishing":
        return <PublishingFields {...props} />;

      default:
        return null;
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(submitForm, handleInvalid)}
        className="space-y-6"
      >
        {service?.status === "published" && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            This service is published. Saved changes may
            appear immediately on the public website.
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
          <nav
            aria-label="Service editor sections"
            className="h-fit rounded-xl border bg-white p-3"
          >
            {SERVICE_TABS.map((tab) => {
              const hasError = Object.keys(errors).some(
                (field) =>
                  FIELD_TAB_MAP[field] === tab.value
              );

              return (
                <button
                  key={tab.value}
                  type="button"
                  disabled={isSubmitting}
                  aria-current={
                    activeTab === tab.value
                      ? "true"
                      : undefined
                  }
                  onClick={() => setActiveTab(tab.value)}
                  className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm ${
                    activeTab === tab.value
                      ? "bg-teal-50 font-medium text-teal-800"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {tab.label}

                  {hasError && (
                    <span
                      className="size-2 rounded-full bg-red-500"
                      aria-label="Validation error"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <section className="min-w-0 rounded-xl border bg-white p-5">
            <h2 className="mb-6 text-lg font-semibold">
              {
                SERVICE_TABS.find(
                  (tab) => tab.value === activeTab
                )?.label
              }
            </h2>

            {renderFields()}
          </section>
        </div>

        {errors.root?.server && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-4 text-sm text-red-600"
          >
            {errors.root.server.message}
          </p>
        )}

        <div className="flex justify-end gap-3 border-t pt-5">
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
            disabled={Boolean(service) && !isDirty}
          >
            {service ? "Save Changes" : "Create Service"}
          </SubmitButton>
        </div>
      </form>
    </FormProvider>
  );
}
