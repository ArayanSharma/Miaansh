import ServiceCard from "./ServiceCard";

const SERVICE_GRID_ITEM = "w-full min-w-0 sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]";

export default function ServicesGrid({ services }) {
  return (
    <ul className="flex flex-wrap justify-center gap-x-5 gap-y-8 lg:gap-y-12">
      {services.map((service, index) => (
        <li key={service._id} className={SERVICE_GRID_ITEM}>
          <ServiceCard service={service} index={index} variant="grid" />
        </li>
      ))}
    </ul>
  );
}
