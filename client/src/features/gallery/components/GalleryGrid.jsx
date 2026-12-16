import GalleryCard from "./GalleryCard";

export default function GalleryGrid({ items, onSelect, editorial, filtered, loading }) {
  if (editorial) {
    const cards = loading ? Array(8).fill(null) : items;
    const split = !filtered && cards.length >= 3;
    return (
      <ul className="flex flex-wrap gap-x-4 gap-y-5 lg:gap-y-[30px]" aria-busy={loading}>
        {cards.map((item, index) => {
          const panorama = split && index === 3;
          let layout = "lg:basis-[calc(25%-12px)] lg:h-[min(21vw,270px)]";
          if (split && index < 3) {
            layout = index === 0
              ? "lg:basis-[calc(41%-11px)] lg:h-[min(27vw,356px)]"
              : "lg:basis-[calc(29.5%-11px)] lg:h-[min(27vw,356px)]";
          }
          if (panorama) layout = "sm:basis-full lg:h-[min(26vw,338px)]";
          return (
            <li
              key={item?._id ?? index}
              className={`h-[clamp(230px,72vw,340px)] min-w-0 grow basis-full rounded-[20px] bg-slate-100 sm:h-[32vw] ${panorama ? "" : "sm:basis-[calc(50%-8px)]"} ${layout}`}
            >
              {loading
                ? <div className="size-full rounded-[20px] bg-slate-200 motion-safe:animate-pulse" />
                : <GalleryCard editorial panorama={panorama} item={item} onOpen={(event) => onSelect(index, event.currentTarget)} />}
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className="grid auto-rows-[minmax(200px,1fr)] gap-4 sm:grid-cols-2 lg:auto-rows-[minmax(235px,20vw)] lg:grid-cols-[1.4fr_1fr_1fr]">
      {items.map((item, index) => (
        <li
          key={item._id}
          className={index === 0 && items.length >= 5 ? "sm:row-span-2" : undefined}
        >
          <GalleryCard item={item} onOpen={(event) => onSelect(index, event.currentTarget)} />
        </li>
      ))}
    </ul>
  );
}
