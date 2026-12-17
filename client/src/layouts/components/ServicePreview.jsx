import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, PlaneTakeoff } from "lucide-react";
import OptimizedImage from "@/shared/components/OptimizedImage";
import { getServicePath } from "@/shared/constants/routes.constants";

export default function ServicePreview({ service, onSelect }) {
  const [previous, setPrevious] = useState(null);
  const [failed, setFailed] = useState(null);
  const image = service.thumbnail?.url ? service.thumbnail : service.banner?.image;
  const available = image?.url && failed !== image.url;

  return (
    <div className="relative isolate flex min-h-0 flex-col justify-end overflow-hidden rounded-2xl bg-slate-950 text-white">
      {available ? (
        <>
          {previous && previous.url !== image.url && (
            <OptimizedImage media={previous} alt="" sizes="460px" className="absolute inset-0 -z-20 size-full object-cover" />
          )}
          <OptimizedImage key={image.url} media={image} alt={image.altText || service.title}
            sizes="460px" priority onError={() => setFailed(image.url)}
            onLoad={(event) => { event.currentTarget.dataset.loaded = "true"; }}
            onTransitionEnd={(event) => { if (event.propertyName === "opacity") setPrevious(image); }}
            className="service-photo absolute inset-0 -z-10 size-full object-cover" />
        </>
      ) : <PlaneTakeoff className="absolute top-6 right-6 text-home-progress" size={40} />}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-slate-950 via-slate-950/75 to-transparent" />
      <div key={service._id} className="service-copy overflow-y-auto p-6">
        <h2 className="text-2xl leading-tight font-bold text-balance">{service.title}</h2>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed">{service.shortDescription}</p>
        <Link to={getServicePath(service.slug)} onClick={onSelect}
          className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-home-coral px-5 font-bold text-white hover:bg-home-teal focus-visible:outline-2 focus-visible:outline-offset-4">
          Explore Service <ArrowUpRight size={17} />
        </Link>
      </div>
    </div>
  );
}
