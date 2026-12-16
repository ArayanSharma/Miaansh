import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import OptimizedImage from "@/shared/components/OptimizedImage";

export default function GalleryLightbox({ items, index, onChange, onClose, opener }) {
  const [failedUrl, setFailedUrl] = useState(null);
  const item = items[index];
  const multiple = items.length > 1;
  const move = (offset) => onChange((index + offset + items.length) % items.length);
  const buttonClass = "grid size-11 shrink-0 place-items-center rounded-full border border-white/40 hover:bg-white/15 focus-visible:outline-white";

  return (
    <Dialog open={Boolean(item)} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent
        onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
        aria-describedby={undefined}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          opener.current?.focus();
        }}
        onKeyDown={(event) => {
          if (!multiple || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }}
        className="inset-0 flex h-dvh max-w-none translate-x-0 translate-y-0 [&_[data-slot=dialog-close]]:size-11 flex-col justify-center rounded-none bg-[#08161e] p-5 pt-12 text-white sm:max-w-none sm:p-10"
      >
        <DialogTitle className="sr-only">Gallery image viewer</DialogTitle>
        {item && (
          <>
            {!item.image?.url || failedUrl === item.image.url ? (
              <p role="status" className="text-center">Image unavailable</p>
            ) : (
              <OptimizedImage
                media={item.image}
                alt={item.altText || item.image.altText || item.title}
                onError={() => setFailedUrl(item.image.url)}
                sizes="90vw"
                className="mx-auto max-h-[75dvh] min-h-0 w-auto max-w-full rounded-xl object-contain"
              />
            )}
            <div className="mx-auto flex w-full max-w-xl items-center justify-center gap-4">
              {multiple && <button type="button" onClick={() => move(-1)} className={buttonClass} aria-label="Previous gallery image"><ArrowLeft aria-hidden="true" size={18} /></button>}
              <p aria-live="polite" className="max-h-[25dvh] min-w-0 overflow-auto text-center wrap-anywhere">
                {item.title}
                {item.description && <span className="mt-1 block text-sm text-white/90">{item.description}</span>}
                <span className="mt-1 block text-xs text-white/75">{index + 1} / {items.length}</span>
              </p>
              {multiple && <button type="button" onClick={() => move(1)} className={buttonClass} aria-label="Next gallery image"><ArrowRight aria-hidden="true" size={18} /></button>}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
