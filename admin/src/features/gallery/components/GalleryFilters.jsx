import { RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SearchInput } from "@/shared/components/SearchInput";
import { FilterSelect } from "@/shared/components/FilterSelect";

import {
  GALLERY_STATUS_OPTIONS,
  GALLERY_FEATURED_OPTIONS,
} from "../constants/gallery.constants";

export function GalleryFilters({ gallery, categories = [] }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          value={gallery.search}
          onChange={gallery.changeSearch}
          placeholder="Search gallery..."
        />

        <FilterSelect
          value={gallery.status}
          onChange={gallery.changeStatus}
          options={GALLERY_STATUS_OPTIONS}
        />

        <FilterSelect
          value={gallery.featured}
          onChange={gallery.changeFeatured}
          options={GALLERY_FEATURED_OPTIONS}
        />

        <Button
          variant="outline"
          size="icon"
          aria-label="Refresh gallery"
          disabled={gallery.loading}
          onClick={gallery.refetch}
        >
          <RefreshCw className="size-4" />
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant={
            gallery.category === "all"
              ? "default"
              : "outline"
          }
          onClick={() => gallery.changeCategory("all")}
        >
          All
        </Button>

        {categories.map((category) => (
          <Button
            key={category._id}
            variant={
              gallery.category === category._id
                ? "default"
                : "outline"
            }
            onClick={() =>
              gallery.changeCategory(category._id)
            }
          >
            {category.name}
          </Button>
        ))}
      </div>
    </div>
  );
}
