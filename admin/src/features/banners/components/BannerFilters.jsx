import { RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

import { SearchInput } from "@/shared/components/SearchInput";

import { FilterSelect } from "@/shared/components/FilterSelect";

import {
  BANNER_STATUS_OPTIONS,
  BANNER_PLACEMENT_FILTERS,
} from "../constants/banner.constants";

export function BannerFilters({ banners }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SearchInput
        value={banners.search}
        onChange={banners.changeSearch}
        placeholder="Search banners..."
      />

      <FilterSelect
        value={banners.placement}
        onChange={banners.changePlacement}
        options={BANNER_PLACEMENT_FILTERS}
        placeholder="All Placements"
      />

      <FilterSelect
        value={banners.status}
        onChange={banners.changeStatus}
        options={BANNER_STATUS_OPTIONS}
        placeholder="All Status"
      />

      <Button
        variant="outline"
        size="icon"
        aria-label="Refresh banners"
        disabled={banners.loading}
        onClick={banners.refetch}
      >
        <RefreshCw className="size-4" />
      </Button>
    </div>
  );
}
