import { useCallback, useState } from "react";
import { useController } from "react-hook-form";
import { blogApi } from "@/features/blogs/api/blogApi";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { useFetch } from "@/shared/hooks/useFetch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function RecommendedArticlesField({ disabled, selectedArticles = [] }) {
  const { field, fieldState } = useController({ name: "content.articleIds", defaultValue: [] });
  const ids = field.value;
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const search = useDebounce(query.trim());
  const list = useCallback((signal) => blogApi.getAll({ status: "published", search, limit: 10, page }, signal), [search, page]);
  const results = useFetch(list);
  const [titles, setTitles] = useState(() => Object.fromEntries(
    selectedArticles.map((article) => [article._id, article.status === "draft" ? article.title + " (draft)" : article.title])
  ));

  function add(item) {
    setTitles((previous) => ({ ...previous, [item._id]: item.title }));
    field.onChange([...ids, item._id]);
  }

  function move(index, offset) {
    const next = [...ids];
    const [id] = next.splice(index, 1);
    next.splice(index + offset, 0, id);
    field.onChange(next);
  }

  return (
    <fieldset className="space-y-3" disabled={disabled}>
      <legend className="font-medium">Recommended articles ({ids.length}/4)</legend>
      <ol>
        {ids.map((id, index) => (
          <li key={id} className="flex flex-wrap items-center gap-2 py-2">
            <span className="min-w-36 flex-1">{index + 1}. {titles[id] || "Unavailable article"}</span>
            <Button type="button" size="sm" variant="outline" disabled={!index} onClick={() => move(index, -1)}>Up</Button>
            <Button type="button" size="sm" variant="outline" disabled={index === ids.length - 1} onClick={() => move(index, 1)}>Down</Button>
            <Button type="button" size="sm" variant="outline" onClick={() => field.onChange(ids.filter((value) => value !== id))}>Remove</Button>
          </li>
        ))}
      </ol>
      {fieldState.error && <p role="alert">{fieldState.error.message}</p>}
      <Input aria-label="Search published articles" placeholder="Search published articles" maxLength={100}
        value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }}
        onKeyDown={(event) => { if (event.key === "Enter") event.preventDefault(); }} />
      {results.error && <Button type="button" onClick={results.refetch}>Retry article search</Button>}
      {results.loading && <p role="status">Loading articles...</p>}
      {results.data?.items.length === 0 && <p>No published articles found.</p>}
      {results.data?.items.map((item) => (
        <button key={item._id} type="button" className="block w-full rounded border p-2 text-left disabled:opacity-50"
          disabled={ids.length >= 4 || ids.includes(item._id)} onClick={() => add(item)}>
          {ids.includes(item._id) ? "Selected" : "Add"} - {item.title}
        </button>
      ))}
      <div className="flex gap-2">
        <Button type="button" variant="outline" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</Button>
        <Button type="button" variant="outline" disabled={!results.data?.pagination.hasNextPage} onClick={() => setPage(page + 1)}>Next</Button>
      </div>
    </fieldset>
  );
}
