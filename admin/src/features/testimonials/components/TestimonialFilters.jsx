import { SearchInput } from "@/shared/components/SearchInput";

import { FilterSelect } from "@/shared/components/FilterSelect";

import {
  TESTIMONIAL_STATUS_OPTIONS,
  TESTIMONIAL_FEATURED_OPTIONS,
} from "../constants/testimonial.constants";

export function TestimonialFilters({
  testimonials,
  disabled,
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SearchInput
        value={testimonials.search}
        onChange={testimonials.changeSearch}
        placeholder="Search testimonials..."
        disabled={disabled}
      />

      <FilterSelect
        value={testimonials.status}
        onChange={testimonials.changeStatus}
        options={TESTIMONIAL_STATUS_OPTIONS}
        disabled={disabled}
      />

      <FilterSelect
        value={testimonials.featured}
        onChange={testimonials.changeFeatured}
        options={TESTIMONIAL_FEATURED_OPTIONS}
        disabled={disabled}
      />
    </div>
  );
}
