import { RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SearchInput } from "@/shared/components/SearchInput";
import { FilterSelect } from "@/shared/components/FilterSelect";

import { SERVICE_STATUS_OPTIONS } from "../constants/service.constants";

const FEATURED_OPTIONS = [
  { label: "All Services", value: "all" },
  { label: "Featured", value: "true" },
  { label: "Not Featured", value: "false" },
];

export function ServiceFilters({ services }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SearchInput
        value={services.search}
        onChange={services.changeSearch}
        placeholder="Search services..."
      />

      <FilterSelect
        value={services.status}
        onChange={services.changeStatus}
        options={SERVICE_STATUS_OPTIONS}
      />

      <FilterSelect
        value={services.featured}
        onChange={services.changeFeatured}
        options={FEATURED_OPTIONS}
      />

      <Button
        variant="outline"
        size="icon"
        aria-label="Refresh services"
        disabled={services.loading}
        onClick={services.refetch}
      >
        <RefreshCw className="size-4" />
      </Button>
    </div>
  );
}
