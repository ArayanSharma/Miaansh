import { Check } from "lucide-react";
import OptimizedImage from "@/shared/components/OptimizedImage";
import RevealImage from "@/shared/components/RevealImage";
import { getFeatureIcon } from "@/shared/constants/featureIcons";

export function ServiceHighlights({ items }) {
  return (
    <ul className="mt-7 grid gap-5 sm:grid-cols-3">
      {items.map(({ icon, title, description, image }, index) => {
        const Icon = getFeatureIcon(icon) || Check;
        return (
          <li key={index} className="group flex items-center gap-3">
            <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-home-coral/10 text-home-coral transition-colors group-hover:bg-home-teal group-hover:text-white">
              {image?.url ? <OptimizedImage media={image} sizes="56px" className="size-full object-cover" alt="" /> : <Icon size={28} />}
            </span>
            <div><h3 className="font-semibold">{title}</h3>{description && <p className="text-sm text-home-muted">{description}</p>}</div>
          </li>
        );
      })}
    </ul>
  );
}

export default function ServiceOverviewSection({ content, title, highlights }) {
  const photos = [content.image, content.secondaryImage].filter(media => media?.url);
  return (
    <section className={photos.length ? "grid items-center gap-7 lg:grid-cols-[46%_1fr] lg:gap-14 lg:px-5" : ""}>
      {!!photos.length && <div className="flex gap-3">
        {photos.map((media, index) => (
          <RevealImage key={index} media={media} alt={media.altText || title} sizes="(min-width:1024px) 580px, 94vw"
            frameClassName="photo-motion min-w-0 flex-1 rounded-3xl" className="h-full min-h-60 w-full object-cover lg:h-[310px]" />
        ))}
      </div>}
      <div>
        <p className="mb-3 flex items-center gap-3 font-bold tracking-wider text-home-coral uppercase after:h-px after:w-16 after:bg-home-coral/40">{content.label ?? "Our Service"}</p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-[40px] sm:leading-tight">{content.heading || title}</h2>
        <p className="mt-3 text-lg whitespace-pre-line">{content.description}</p>
        {highlights?.items?.length > 0 && <>
          {highlights.heading && <h3 className="mt-4 font-bold">{highlights.heading}</h3>}
          {highlights.description && <p>{highlights.description}</p>}
          <ServiceHighlights items={highlights.items} />
        </>}
      </div>
    </section>
  );
}

export function ServiceBenefitsSection({ content }) {
  return (
    <section className="grid items-center gap-6 rounded-3xl bg-home-coral/6 p-6 lg:grid-cols-[30%_1fr] lg:px-12">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">{content.heading}</h2>
        {content.description && <p className="mt-2">{content.description}</p>}
      </div>
      <ul className="gap-8 space-y-4 sm:columns-2 sm:gap-14 lg:border-l lg:border-home-coral/15 lg:pl-10">
        {content.items.map(({ title, description, icon, image }, index) => {
          const Icon = icon === "CheckCircle" ? Check : getFeatureIcon(icon) || Check;
          return (
            <li key={index} className="flex break-inside-avoid gap-4">
              {image?.url ? <OptimizedImage media={image} sizes="24px" className="size-6 shrink-0 object-cover" alt="" /> : <Icon className="shrink-0 text-home-coral" />}
              <div className="font-medium">{title}{description && <p className="text-sm font-normal">{description}</p>}</div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
