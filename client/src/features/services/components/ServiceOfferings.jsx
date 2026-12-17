import { ArrowRight, Check } from "lucide-react";
import { serviceEnquiryPath } from "@/shared/constants/routes.constants";
import { Link, useParams } from "react-router-dom";
import OptimizedImage from "@/shared/components/OptimizedImage";
import { getFeatureIcon } from "@/shared/constants/featureIcons";

function Intro({ content }) {
  return (
    <div className="mx-auto mb-7 max-w-2xl space-y-2 text-center">
      {content.heading && <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{content.heading}</h2>}
      {content.description && <p className="text-lg text-home-muted">{content.description}</p>}
    </div>
  );
}

export function ServiceOptionsSection({ content }) {
  const { slug } = useParams();
  return (
    <section>
      <Intro content={content} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {content.items.map((item, index) => (
          <article key={index} className="group relative flex flex-col overflow-hidden rounded-3xl border border-gray-200 hover:border-home-teal hover:shadow-lg focus-within:ring-2 focus-within:ring-home-teal motion-safe:transition motion-safe:hover:-translate-y-1">
            <OptimizedImage media={item.image} alt={item.image?.altText || item.title} sizes="(min-width:1024px) 430px, 94vw"
              className="aspect-[2.35] w-full bg-home-off-white object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]" />
            <div className={`flex flex-1 items-center justify-between gap-3 rounded-t-2xl bg-white p-5 ${item.image?.url ? "-mt-4 z-10" : ""}`}>
              <div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-sm text-home-muted">{item.description}</p>
              </div>
              {item.href && (
                <Link to={serviceEnquiryPath(item.href, slug)} aria-label={item.linkLabel || item.title}
                  className="flex min-h-11 min-w-11 items-center justify-center rounded-full bg-home-coral px-3 text-sm text-white after:absolute after:inset-0 group-hover:bg-home-teal">
                  {item.linkLabel}<ArrowRight size={20} />
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ServiceProcessSection({ content }) {
  return (
    <section>
      <Intro content={content} />
      <ol className="grid gap-y-7 overflow-hidden md:grid-cols-2 lg:grid-cols-4">
        {content.items.map(({ title, description, icon, image }, index) => {
          const Icon = getFeatureIcon(icon) || Check;
          return (
            <li key={index} className="relative flex gap-4 md:flex-col md:items-center md:px-4 md:text-center">
              <span className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-full bg-[#ffe9eb] text-home-coral">
                {image?.url ? <OptimizedImage media={image} sizes="64px" className="size-full object-cover" alt="" /> : <Icon size={30} />}
              </span>
              <div>
                <h3 className="text-lg font-bold">{index + 1}. {title}</h3>
                <p className="mt-2 text-home-muted">{description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
