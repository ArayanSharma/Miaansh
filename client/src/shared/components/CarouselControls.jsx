import { ArrowLeft, ArrowRight } from "lucide-react";

const button = "grid size-11 shrink-0 place-items-center rounded-full text-home-heading transition-colors hover:brightness-95 disabled:opacity-40 motion-reduce:transition-none";

export function CarouselControls({ carousel, label }) {
  const { index, count, move } = carousel;
  if (count < 2) return null;
  return (
    <div className="flex gap-2.5">
      <button type="button" className={`${button} border border-home-muted/60`} disabled={index === 0} onClick={() => move(-1)} aria-label={`Previous ${label}`}>
        <ArrowLeft className="size-[18px]" aria-hidden="true" />
      </button>
      <button type="button" className={`${button} bg-home-coral`} disabled={index >= count - 1} onClick={() => move(1)} aria-label={`Next ${label}`}>
        <ArrowRight className="size-[18px]" aria-hidden="true" />
      </button>
    </div>
  );
}

export function CarouselProgress({ carousel, label, className = "" }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(carousel.progress * 100)}
      className={`h-1 overflow-hidden rounded-full bg-[#cdd0d0] ${className}`}
    >
      <div className="h-full origin-left rounded-full bg-home-progress transition-transform motion-reduce:transition-none" style={{ transform: `scaleX(${carousel.progress})` }} />
    </div>
  );
}
