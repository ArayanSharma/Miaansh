import { ArrowDown } from "lucide-react";

export default function GalleryLoadMore({ loading, failed, onClick }) {
  return (
    <div className="mt-8 text-center">
      {failed && <p role="alert" className="mb-4">More images could not be loaded.</p>}
      <button
        type="button"
        disabled={loading}
        onClick={onClick}
        className="inline-flex min-h-[52px] items-center gap-2 rounded-full border bg-white px-7 font-bold hover:bg-slate-100 disabled:opacity-60"
      >
        {loading ? "Loading images..." : failed ? "Retry loading images" : "Load More Images"}
        <ArrowDown size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
