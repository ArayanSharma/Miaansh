import { SearchInput } from "@/shared/components/SearchInput";

import { FilterSelect } from "@/shared/components/FilterSelect";

import {
  FAQ_STATUS_OPTIONS,
  FAQ_SCOPE_OPTIONS,
  FAQ_FEATURED_OPTIONS,
} from "../constants/faq.constants";

export function FaqFilters({
  faqs,
  services = [],
  disabled,
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SearchInput
        value={faqs.search}
        onChange={faqs.changeSearch}
        placeholder="Search questions..."
        disabled={disabled}
      />

      <FilterSelect
        value={faqs.status}
        onChange={faqs.changeStatus}
        options={FAQ_STATUS_OPTIONS}
        disabled={disabled}
      />

      <FilterSelect
        value={faqs.scope}
        onChange={faqs.changeScope}
        options={FAQ_SCOPE_OPTIONS}
        disabled={disabled}
      />

      {faqs.scope === "service" && (
        <FilterSelect
          value={faqs.service}
          onChange={faqs.changeService}
          options={[
            {
              label: "All Services",
              value: "all",
            },

            ...services.map((service) => ({
              label: service.title,
              value: service._id,
            })),
          ]}
          disabled={disabled}
        />
      )}

      <FilterSelect
        value={faqs.featured}
        onChange={faqs.changeFeatured}
        options={FAQ_FEATURED_OPTIONS}
        disabled={disabled}
      />
    </div>
  );
}
