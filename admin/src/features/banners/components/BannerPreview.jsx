import { useState } from "react";

import {
  Monitor,
  Smartphone,
  ImageOff,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export function BannerPreview({ banner, onClose }) {
  const [device, setDevice] = useState("desktop");

  const isMobile = device === "mobile";

  const image = isMobile
    ? banner.mobileImage || banner.desktopImage
    : banner.desktopImage;

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-5xl">
        <DialogHeader>
          <DialogTitle>Banner Preview</DialogTitle>

          <DialogDescription>
            {banner.name} — approximate layout preview.
          </DialogDescription>
        </DialogHeader>

        <div className="flex justify-center gap-2">
          <Button
            variant={isMobile ? "outline" : "default"}
            onClick={() => setDevice("desktop")}
          >
            <Monitor className="size-4" />
            Desktop
          </Button>

          <Button
            variant={isMobile ? "default" : "outline"}
            onClick={() => setDevice("mobile")}
          >
            <Smartphone className="size-4" />
            Mobile
          </Button>
        </div>

        <div
          className={
            isMobile
              ? "mx-auto w-full max-w-[320px]"
              : "w-full"
          }
        >
          <div
            className={`relative overflow-hidden rounded-xl bg-slate-900 ${
              isMobile ? "min-h-[460px]" : "min-h-[320px]"
            }`}
          >
            {image?.url ? (
              <img
                src={image.url}
                alt={image.altText || banner.name}
                className="absolute inset-0 size-full object-cover"
              />
            ) : (
              <ImageOff className="absolute right-4 top-4 size-8 text-slate-400" />
            )}

            <div className="absolute inset-0 bg-black/50" />

            <div className="relative z-10 flex min-h-[inherit] flex-col justify-center p-6 text-white">
              <p className="mb-2 text-sm text-teal-200">
                {banner.subheading}
              </p>

              <h2 className="text-2xl font-bold sm:text-3xl">
                {banner.heading}
              </h2>

              <p className="mt-3 max-w-lg text-sm">
                {banner.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {(banner.buttons || []).map(
                  (button, index) => (
                    <span
                      key={index}
                      className={
                        button.variant === "outline"
                          ? "rounded-md border border-white px-4 py-2 text-sm"
                          : button.variant === "secondary"
                            ? "rounded-md bg-white px-4 py-2 text-sm text-slate-900"
                            : "rounded-md bg-[#dc6257] px-4 py-2 text-sm"
                      }
                    >
                      {button.label}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
