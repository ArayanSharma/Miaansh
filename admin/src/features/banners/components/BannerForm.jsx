import { useState } from "react";

import { FormProvider, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";

import { Button } from "@/components/ui/button";

import { SubmitButton } from "@/shared/components/SubmitButton";

import { getErrorMessage } from "@/shared/utils/getErrorMessage";

import { applyValidationErrors } from "@/shared/utils/getValidationErrors";

import { ButtonsField } from "@/features/sections/components/fields/ButtonsField";

import { BannerGeneralFields } from "./BannerGeneralFields";

import { BannerImageFields } from "./BannerImageFields";

import { BannerScheduleFields } from "./BannerScheduleFields";

import { bannerSchema } from "../schemas/banner.schema";

import {
  normalizeBannerValues,
  buildBannerPayload,
} from "../utils/banner.utils";

export function BannerForm({ banner, onSubmit, onCancel }) {
  const [activeTab, setActiveTab] = useState("general");

  const methods = useForm({
    resolver: zodResolver(bannerSchema),

    defaultValues: normalizeBannerValues(banner),

    shouldUnregister: false,
  });

  const {
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isDirty },
  } = methods;

  const submitForm = async (data) => {
    try {
      await onSubmit(buildBannerPayload(data));
    } catch (error) {
      applyValidationErrors(error, setError);

      setError("root.server", {
        type: "server",
        message: getErrorMessage(error),
      });
    }
  };

  const handleInvalid = (errors) => {
    if (errors.desktopImage || errors.mobileImage) {
      setActiveTab("images");
    } else if (errors.buttons) {
      setActiveTab("buttons");
    } else if (
      errors.startDate ||
      errors.endDate ||
      errors.status
    ) {
      setActiveTab("schedule");
    } else {
      setActiveTab("general");
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        className="space-y-6"
        onSubmit={handleSubmit(submitForm, handleInvalid)}
      >
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">General</TabsTrigger>

            <TabsTrigger value="images">Images</TabsTrigger>

            <TabsTrigger value="buttons">Buttons</TabsTrigger>

            <TabsTrigger value="schedule">
              Schedule
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="pt-4">
            <BannerGeneralFields disabled={isSubmitting} />
          </TabsContent>

          <TabsContent value="images" className="pt-4">
            <BannerImageFields disabled={isSubmitting} />
          </TabsContent>

          <TabsContent value="buttons" className="pt-4">
            <ButtonsField
              name="buttons"
              disabled={isSubmitting}
            />
          </TabsContent>

          <TabsContent value="schedule" className="pt-4">
            <BannerScheduleFields disabled={isSubmitting} />
          </TabsContent>
        </Tabs>

        {errors.root?.server && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
          >
            {errors.root.server.message}
          </p>
        )}

        <div className="flex justify-end gap-2 border-t pt-4">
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
            disabled={Boolean(banner) && !isDirty}
            loadingText="Saving..."
          >
            {banner ? "Save Changes" : "Create Banner"}
          </SubmitButton>
        </div>
      </form>
    </FormProvider>
  );
}
