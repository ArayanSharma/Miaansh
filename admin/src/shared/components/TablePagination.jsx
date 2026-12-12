import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

export function TablePagination({
  pagination,
  onPageChange,
  onLimitChange,
  disabled = false,
}) {
  if (!pagination) return null;

  const { page, limit, total, totalPages } = pagination;

  const lastPage = Math.max(totalPages, 1);

  const from = total === 0 ? 0 : (page - 1) * limit + 1;

  const to = Math.min(page * limit, total);

  return (
    <div className="flex flex-col gap-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-muted-foreground">
        Showing {from}–{to} of {total} records
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <Select
          value={String(limit)}
          onValueChange={(value) =>
            onLimitChange(Number(value))
          }
          disabled={disabled}
        >
          <SelectTrigger
            aria-label="Records per page"
            className="w-20"
          >
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            {[10, 20, 50, 100].map((size) => (
              <SelectItem key={size} value={String(size)}>
                {size}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <span className="px-2 text-sm">
          Page {page} of {lastPage}
        </span>

        <Button
          variant="outline"
          size="icon"
          aria-label="First page"
          disabled={disabled || page <= 1}
          onClick={() => onPageChange(1)}
        >
          <ChevronsLeft className="size-4" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          aria-label="Previous page"
          disabled={disabled || page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft className="size-4" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          aria-label="Next page"
          disabled={disabled || page >= lastPage}
          onClick={() => onPageChange(page + 1)}
        >
          <ChevronRight className="size-4" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          aria-label="Last page"
          disabled={disabled || page >= lastPage}
          onClick={() => onPageChange(lastPage)}
        >
          <ChevronsRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}
