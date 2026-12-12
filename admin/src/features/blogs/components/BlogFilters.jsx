import { SearchInput } from "@/shared/components/SearchInput";
import { FilterSelect } from "@/shared/components/FilterSelect";

import {
  BLOG_STATUS_OPTIONS,
  BLOG_FEATURED_OPTIONS,
} from "../constants/blog.constants";

export function BlogFilters({ blogs, categories }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SearchInput
        value={blogs.search}
        onChange={blogs.changeSearch}
        placeholder="Search blogs..."
      />

      <FilterSelect
        value={blogs.status}
        onChange={blogs.changeStatus}
        options={BLOG_STATUS_OPTIONS}
      />

      <FilterSelect
        value={blogs.category}
        onChange={blogs.changeCategory}
        options={[
          { label: "All Categories", value: "all" },

          ...categories.map((category) => ({
            label: category.name,
            value: category._id,
          })),
        ]}
      />

      <FilterSelect
        value={blogs.featured}
        onChange={blogs.changeFeatured}
        options={BLOG_FEATURED_OPTIONS}
      />
    </div>
  );
}
