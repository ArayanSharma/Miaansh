import { RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

import { SearchInput } from "@/shared/components/SearchInput";

import { FilterSelect } from "@/shared/components/FilterSelect";

import { PAGE_STATUS_OPTIONS } from "../constants/page.constants";

export function PageFilters({ pages }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SearchInput
        value={pages.search}
        onChange={pages.changeSearch}
        placeholder="Search pages..."
      />

      <FilterSelect
        value={pages.status}
        onChange={pages.changeStatus}
        options={PAGE_STATUS_OPTIONS}
        placeholder="All Status"
      />

      <Button
        variant="outline"
        size="icon"
        aria-label="Refresh pages"
        disabled={pages.loading}
        onClick={pages.refetch}
      >
        <RefreshCw className="size-4" />
      </Button>
    </div>
  );
}
