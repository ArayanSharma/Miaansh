import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import OptimizedImage from "@/shared/components/OptimizedImage";
import { getServicePath } from "@/shared/constants/routes.constants";

export default function ServiceCard({ service, index, variant = "carousel" }) {
  const grid = variant === "grid";
  return (
    <article className={`relative flex h-full flex-col rounded-[22px] bg-white ${grid ? "site-card" : "ring-1 ring-black/5"}`}>
      <Link to={getServicePath(service.slug)} aria-label={service.title} className="group flex h-full flex-col overflow-hidden rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-home-teal">
        <div className="relative aspect-[1.65] overflow-hidden bg-home-off-white">
          <OptimizedImage media={service.thumbnail} alt={service.thumbnail?.altText || service.title} sizes={grid ? "(min-width: 1024px) 410px, (min-width: 640px) 46vw, 94vw" : "(min-width: 1024px) 390px, 86vw"} className={`size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.04]`} />
          <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-sm font-semibold text-[#102032]" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-home-coral text-home-heading transition-colors group-hover:bg-home-teal group-hover:text-white motion-reduce:transition-none">
            <ArrowRight className="size-[18px]" aria-hidden="true" />
          </span>
        </div>
        <div className={`relative -mt-4 flex flex-1 flex-col rounded-t-[22px] bg-white ${grid ? "gap-3 px-4 py-5 lg:gap-5 lg:px-5" : "gap-5 p-5 lg:gap-8"}`}>
          <h3 className="text-xl leading-tight font-bold lg:text-[1.5rem]">{service.title}</h3>
          {service.shortDescription && <p className="text-[15px] leading-snug text-home-muted">{service.shortDescription}</p>}
        </div>
      </Link>
    </article>
  );
}
