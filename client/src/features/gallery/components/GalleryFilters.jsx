import { Flower2, Grid2X2, Heart, Helicopter, Map, Plane, TrendingUp } from "lucide-react";

const icons = { Flower2, Heart, Helicopter, Map, Plane, TrendingUp };

export default function GalleryFilters({ categories, selected, onChange }) {
  const filters = [{ slug: "", name: "All" }, ...categories];

  return (
    <div role="group" aria-label="Filter gallery by category" className="flex gap-3 overflow-x-auto px-1 pt-1 pb-3 justify-center-safe">
      {filters.map(({ slug, name, icon }) => {
        const Icon = slug ? (Object.hasOwn(icons, icon) ? icons[icon] : null) : Grid2X2;
        const active = selected === slug;
        return (
          <button
            key={slug}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(slug)}
            className={`inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium text-[#152133] transition-colors focus-visible:outline-white motion-reduce:transition-none ${active ? "bg-home-coral text-home-heading" : "bg-[#f3f7fb] hover:bg-home-cyan"}`}
          >
            {Icon && <Icon className="size-4" aria-hidden="true" />}
            {name}
          </button>
        );
      })}
    </div>
  );
}
