import { useSiteCarousel } from "@/shared/hooks/useSiteCarousel";
import { CarouselControls, CarouselProgress } from "@/shared/components/CarouselControls";
import TestimonialCard from "./TestimonialCard";

const OPTIONS = { align: "start", containScroll: "trimSnaps" };

export default function TestimonialCarousel({ testimonials }) {
  const { attachViewport, onKeyDown, ...carousel } = useSiteCarousel(OPTIONS);
  return (
    <div role="group" aria-label="Testimonials carousel" onKeyDown={onKeyDown}>
      <div className="mt-5 flex justify-end">
        <CarouselControls carousel={carousel} label="testimonials" />
      </div>
      <div ref={attachViewport} className="mt-6 overflow-hidden">
        <div className="-ml-5 flex touch-pan-y">
          {testimonials.map((testimonial) => (
            <div key={testimonial._id} className="min-w-0 flex-[0_0_93%] pl-5 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </div>
      </div>
      <CarouselProgress carousel={carousel} label="Testimonials carousel progress" className="mt-8" />
    </div>
  );
}
