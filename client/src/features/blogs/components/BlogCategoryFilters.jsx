import ErrorState from "@/shared/components/ErrorState";
import { useBlogCategories } from "../hooks/useBlogs";

export default function BlogCategoryFilters({ selected, onChange }) {
  const { data, loading, error, retry } = useBlogCategories();
  if (loading) return <div role="status" aria-label="Loading categories" className="mt-4 h-11 rounded-full bg-slate-100 motion-safe:animate-pulse" />;
  if (error) return <ErrorState onRetry={retry}>Article categories are temporarily unavailable.</ErrorState>;

  return (
    <div role="group" aria-label="Filter articles by category" className="mt-4 flex gap-2 overflow-x-auto p-1 sm:flex-wrap xl:gap-3">
      {[{ name: "All Articles", slug: "" }, ...data].map(({ name, slug }) => (
        <button type="button" key={slug} aria-pressed={selected === slug} onClick={() => onChange(slug)}
          className="min-h-11 max-w-full shrink-0 rounded-full bg-home-off-white px-4 text-sm font-medium wrap-anywhere transition-colors hover:bg-home-cyan aria-pressed:bg-home-teal aria-pressed:text-white motion-reduce:transition-none xl:px-6">
          {name}
        </button>
      ))}
    </div>
  );
}
