import { useEffect } from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

export function GalleryPreview({
  items,
  index,
  onIndexChange,
  onClose,
}) {
  const open = index !== null;

  const item = open ? items[index] : null;

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "ArrowLeft" && index > 0) {
        onIndexChange(index - 1);
      }

      if (
        event.key === "ArrowRight" &&
        index < items.length - 1
      ) {
        onIndexChange(index + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener("keydown", handleKeyDown);
  }, [open, index, items.length, onIndexChange]);

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!value) onClose();
      }}
    >
      <DialogContent className="max-h-[95dvh] overflow-y-auto border-slate-800 bg-slate-950 text-white sm:max-w-5xl">
        <DialogTitle>
          {item?.title || "Gallery Preview"}
        </DialogTitle>

        <DialogDescription className="text-slate-400">
          Use arrow keys to navigate images.
        </DialogDescription>

        {item && (
          <>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Previous image"
                disabled={index === 0}
                onClick={() => onIndexChange(index - 1)}
              >
                <ChevronLeft />
              </Button>

              <div className="min-w-0 flex-1">
                {item.image?.url && (
                  <img
                    src={item.image.url}
                    alt={item.altText || item.title}
                    className="max-h-[65dvh] w-full object-contain"
                  />
                )}
              </div>

              <Button
                variant="ghost"
                size="icon"
                aria-label="Next image"
                disabled={index === items.length - 1}
                onClick={() => onIndexChange(index + 1)}
              >
                <ChevronRight />
              </Button>
            </div>

            <div className="space-y-2 text-center">
              <p>{item.description}</p>

              <p className="text-sm text-slate-400">
                {index + 1} / {items.length}
              </p>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
