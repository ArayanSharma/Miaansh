import BlogCard from "./BlogCard";

export default function BlogGrid({ items, loading }) {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy={loading}>
      {loading
        ? Array.from({ length: 6 }, (_, index) => <div key={index} className="h-[28rem] rounded-3xl bg-slate-100 motion-safe:animate-pulse" />)
        : items.map((article) => <BlogCard key={article._id} article={article} listing />)}
    </div>
  );
}
