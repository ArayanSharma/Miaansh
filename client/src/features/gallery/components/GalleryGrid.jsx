import GalleryCard from "./GalleryCard";

export default function GalleryGrid({ items, onSelect }) {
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
