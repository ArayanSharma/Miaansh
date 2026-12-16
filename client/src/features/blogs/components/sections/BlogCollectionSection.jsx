import { useRef, useState } from "react";
import SectionHeading from "@/shared/components/SectionHeading";
import ErrorState from "@/shared/components/ErrorState";
import EmptyState from "@/shared/components/EmptyState";
import { Container } from "@/shared/components/common/Container";
import { useBlogs } from "../../hooks/useBlogs";
import BlogCategoryFilters from "../BlogCategoryFilters";
import BlogSearch from "../BlogSearch";
import BlogGrid from "../BlogGrid";
import BlogPagination from "../BlogPagination";

const initial = { search: "", category: "", page: 1 };

export default function BlogCollectionSection({ content }) {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState(initial);
  const results = useRef(null);
  const { data, loading, error, retry } = useBlogs({ ...query, limit: 6 });
  const total = data?.pagination.total;
  const filtered = query.search || query.category;

  function submit(search) {
    setInput(search);
    if (search !== query.search) setQuery({ ...query, search, page: 1 });
  }

  function changePage(page) {
    if (page === query.page) return;
    setQuery({ ...query, page });
    results.current.focus();
    results.current.scrollIntoView({ block: "start" });
  }

  return (
    <Container as="section" id="blogs-list" className="py-9 lg:py-14">
      <div className="text-[#0c192b]">
        <SectionHeading content={{ heading: content.searchHeading, description: content.searchDescription }} />
        <BlogSearch value={input} onChange={(value) => value ? setInput(value) : submit("")} onSubmit={submit} onClear={() => submit("")} />
        <BlogCategoryFilters selected={query.category} onChange={(category) => {
          if (category !== query.category) setQuery({ ...query, category, page: 1 });
        }} />
        <p className="mt-5 min-h-5 text-sm text-home-muted" role="status">
          {loading ? "Searching articles..." : data && `${total} matching article${total === 1 ? "" : "s"}`}
        </p>
      </div>
      <div ref={results} tabIndex={-1} className="mt-10 scroll-mt-6 outline-none lg:mt-14">
        <SectionHeading content={content} />
        {error && <ErrorState onRetry={retry}>Articles could not be loaded.</ErrorState>}
        {data && !data.items.length && (
          <div className="py-8 text-center">
            <EmptyState>{filtered ? "No articles found matching your search." : "New aviation insights will be available soon."}</EmptyState>
            {(filtered || query.page > 1) && (
              <button type="button" className="min-h-11 font-bold text-home-teal underline" onClick={() => { setInput(""); setQuery(initial); }}>
                Clear search and filters
              </button>
            )}
          </div>
        )}
        {(loading || data?.items.length > 0) && <BlogGrid items={data?.items} loading={loading} />}
        {data && <BlogPagination pagination={data.pagination} onChange={changePage} />}
      </div>
    </Container>
  );
}
