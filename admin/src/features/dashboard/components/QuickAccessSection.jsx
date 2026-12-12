import { QuickAccessCard } from "./QuickAccessCard";

export function QuickAccessSection({ title, items = [] }) {
  if (!items.length) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold tracking-tight text-slate-900">
        {title}
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {items.map((item) => (
          <QuickAccessCard
            key={item.path}
            title={item.label}
            description={item.description}
            icon={item.icon}
            path={item.path}
          />
        ))}
      </div>
    </section>
  );
}
