import { Asterisk, LayoutGrid, Send, Flower2, Grid2X2, Heart, Helicopter, Map, Plane, TrendingUp } from "lucide-react";

const icons = { Flower2, Heart, Helicopter, Map, Plane, TrendingUp };

const galleryIcons = { helicopters: Helicopter, aircraft: Send, weddings: Heart, "flower-dropping": Asterisk, "joy-rides": TrendingUp, "aerial-surveys": Map };

export default function GalleryFilters({ categories, selected, onChange, editorial }) {
  const filters = [{ slug: "", name: "All" }, ...categories];

  return (
    <div role="group" aria-label="Filter gallery by category" className="flex gap-3 overflow-x-auto px-1 pt-1 pb-3 justify-center-safe">
      {filters.map(({ slug, name, icon }) => {
        const configured = Object.hasOwn(icons, icon) ? icons[icon] : null;
        const Icon = editorial
          ? (Object.hasOwn(galleryIcons, slug) ? galleryIcons[slug] : configured || LayoutGrid)
          : slug ? configured : Grid2X2;
        const active = selected === slug;
        const inactive = editorial
          ? "bg-[#f3f7fb] text-[#152133] hover:bg-slate-200"
          : "bg-[#f3f7fb] text-[#152133] hover:bg-home-cyan";
        const selectedStyle = editorial
          ? "bg-home-coral text-white [text-shadow:0_1px_2px_#8b1524]"
          : "bg-home-coral text-home-heading";
        return (
          <button
            key={slug}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(slug)}
            className={`inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-colors motion-reduce:transition-none ${editorial ? "xl:px-7 focus-visible:outline-[#0c192b]" : "focus-visible:outline-white"} ${active ? selectedStyle : inactive}`}
          >
            {Icon && <Icon className="size-4" aria-hidden="true" />}
            {name}
          </button>
        );
      })}
    </div>
  );
}
