import { ChevronLeft, ChevronRight } from "lucide-react";
import { Pagination, PaginationContent, PaginationItem } from "@/components/ui/pagination";

export default function BlogPagination({ pagination, onChange }) {
  const { page, totalPages } = pagination;
  if (totalPages < 2) return null;
  const start = Math.max(1, Math.min(page - 1, totalPages - 2));
  const pages = Array.from({ length: Math.min(3, totalPages) }, (_, index) => start + index);
  const style = "grid size-11 place-items-center rounded-full font-bold hover:bg-home-cyan aria-[current=page]:bg-home-teal aria-[current=page]:text-white";

  return (
    <Pagination aria-label="Article pages" className="mt-9">
      <PaginationContent className="gap-2">
        {start > 1 && <PaginationItem><button type="button" className={style} aria-label="Previous page" onClick={() => onChange(page - 1)}><ChevronLeft /></button></PaginationItem>}
        {pages.map((number) => (
          <PaginationItem key={number}>
            <button type="button" className={style} aria-label={`Page ${number}`}
              aria-current={number === page ? "page" : undefined} onClick={() => onChange(number)}>
              {String(number).padStart(2, "0")}
            </button>
          </PaginationItem>
        ))}
        {pages.at(-1) < totalPages && <PaginationItem><button type="button" className={style} aria-label="Next page" onClick={() => onChange(page + 1)}><ChevronRight /></button></PaginationItem>}
      </PaginationContent>
    </Pagination>
  );
}
