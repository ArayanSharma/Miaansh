import {
  LayoutGrid,
  List,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { SearchInput } from "@/shared/components/SearchInput";

import { FilterSelect } from "@/shared/components/FilterSelect";

import {
  MEDIA_FOLDER_FILTERS,
  MEDIA_SORT_OPTIONS,
} from "../constants/media.constants";

export function MediaFilters({
  media,
  view,
  onViewChange,
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SearchInput
        value={media.search}
        onChange={media.changeSearch}
        placeholder="Search images..."
      />

      <FilterSelect
        value={media.folder}
        onChange={media.changeFolder}
        options={MEDIA_FOLDER_FILTERS}
        placeholder="All Folders"
      />

      <FilterSelect
        value={media.sort}
        onChange={media.changeSort}
        options={MEDIA_SORT_OPTIONS}
        placeholder="Sort images"
      />

      <Button
        variant="outline"
        size="icon"
        aria-label="Refresh media"
        disabled={media.loading}
        onClick={media.refetch}
      >
        <RefreshCw className="size-4" />
      </Button>

      <div className="flex items-center gap-1 rounded-lg border p-1">
        <Button
          size="icon"
          variant={view === "grid" ? "secondary" : "ghost"}
          aria-label="Grid view"
          aria-pressed={view === "grid"}
          onClick={() => onViewChange("grid")}
        >
          <LayoutGrid className="size-4" />
        </Button>

        <Button
          size="icon"
          variant={view === "table" ? "secondary" : "ghost"}
          aria-label="Table view"
          aria-pressed={view === "table"}
          onClick={() => onViewChange("table")}
        >
          <List className="size-4" />
        </Button>
      </div>
    </div>
  );
}
