import OptimizedImage from "@/shared/components/OptimizedImage";
import Paragraphs from "@/shared/components/Paragraphs";

export default function VisionMissionCard({ item, icon: Icon }) {
  return (
    <article className="site-reveal rounded-[24px] border border-[#e5e7eb] bg-white p-4 text-home-heading lg:p-5">
      <OptimizedImage media={item.image} sizes="(min-width: 1024px) 570px, (min-width: 768px) 45vw, 93vw" className="aspect-[2.25] w-full rounded-2xl object-cover" />
      <div className="space-y-3 px-2 py-5 lg:py-6">
        <Icon className="size-8 text-home-medium" strokeWidth={1.8} aria-hidden="true" />
        {item.title && <h3 className="text-2xl font-bold tracking-tight lg:text-3xl">{item.title}</h3>}
        <Paragraphs text={item.description} className="space-y-3 text-base leading-snug text-home-muted lg:text-lg" />
      </div>
    </article>
  );
}
