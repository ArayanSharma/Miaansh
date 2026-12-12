import { Quote, Star, UserRound } from "lucide-react";
import OptimizedImage from "@/shared/components/OptimizedImage";
import RevealImage from "@/shared/components/RevealImage";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function TestimonialCard({ testimonial }) {
  const { avatar, coverImage, rating, message, name, designation, company } = testimonial;
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[21px] border border-[#e0e8e9] bg-white">
      <RevealImage media={coverImage} sizes="(min-width: 1024px) 410px, 86vw" frameClassName="aspect-[3.05] w-full shrink-0" className="size-full object-cover" />
      <div className="relative flex flex-1 flex-col px-5 pt-11 pb-6">
        <span className={`absolute left-5 grid size-11 place-items-center rounded-full bg-[#c8e7f8] text-[#226b7d] ${coverImage?.url ? "-top-5" : "top-3"}`}>
          <Quote className="size-5" aria-hidden="true" />
        </span>
        {rating != null && (
          <div role="img" aria-label={`${rating} out of 5 stars`} className="absolute top-3 right-5 flex gap-0.5 text-[#ad6500]">
            {Array.from({ length: rating }, (_, index) => <Star key={index} className="size-4 fill-[#f4a513]" aria-hidden="true" />)}
          </div>
        )}
        <blockquote className={`line-clamp-5 leading-snug ${!coverImage?.url ? "mt-4" : ""}`}>“{message}”</blockquote>
        <Dialog>
          <DialogTrigger asChild>
            <button type="button" className="mt-2 mb-4 w-fit text-sm font-medium text-home-teal underline underline-offset-4">
              Read full review<span className="sr-only"> by {name}</span>
            </button>
          </DialogTrigger>
          <DialogContent aria-describedby={undefined} className="max-h-[85dvh] overflow-y-auto sm:max-w-lg">
            <DialogTitle>Review by {name}</DialogTitle>
            <blockquote className="whitespace-pre-line">“{message}”</blockquote>
          </DialogContent>
        </Dialog>
        <div className="mt-auto flex items-center gap-3 border-t border-[#e0e8e9] pt-4">
          <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-full bg-[#edf1f3] text-[#152133]">
            {avatar?.url
              ? <OptimizedImage media={avatar} alt="" sizes="48px" className="size-full object-cover" />
              : <UserRound className="size-5" aria-hidden="true" />}
          </span>
          <div>
            <p className="font-bold">{name}</p>
            {(designation || company) && <p className="text-sm text-home-muted">{[designation, company].filter(Boolean).join(" · ")}</p>}
          </div>
        </div>
      </div>
    </article>
  );
}
