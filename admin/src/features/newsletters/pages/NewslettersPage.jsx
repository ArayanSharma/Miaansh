import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ConfirmDialog } from "@/shared/components/ConfirmDialog";
import { TablePagination } from "@/shared/components/TablePagination";
import { listSubscribers, exportSubscribers, unsubscribe } from "../api/newsletterApi";

export default function NewslettersPage() {
  const [query, setQuery] = useState({ page: 1, limit: 20, search: "" });
  const [result, setResult] = useState(null);
  const [selected, setSelected] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function reload(changes = {}) {
    setError("");
    setResult(null);
    setQuery(current => ({ ...current, ...changes }));
  }

  useEffect(() => {
    const controller = new AbortController();
    listSubscribers(query, controller.signal).then(data => {
      if (!controller.signal.aborted) setResult(data);
    }).catch(() => {
      if (!controller.signal.aborted) setError("Could not load subscribers.");
    });
    return () => controller.abort();
  }, [query]);

  async function performAction(action) {
    setBusy(true);
    setError("");
    try {
      if (action === "export") {
        await exportSubscribers(query);
      } else {
        await unsubscribe(selected._id);
        setSelected(null);
        reload({ page: result.items.length === 1 ? Math.max(1, query.page - 1) : query.page });
      }
    } catch {
      setError(action === "export" ? "Export failed. Try narrowing your filters." : "Unable to unsubscribe. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Newsletter subscribers</h1>
      <p className="text-sm text-muted-foreground">Sign-ups from Blogs and articles. Email delivery is disabled. Unsubscribed addresses stay opted out.</p>
      <form className="flex flex-wrap gap-3" onSubmit={event => {
        event.preventDefault();
        reload({ page: 1, search: new FormData(event.currentTarget).get("search").trim() });
      }}>
        <Input name="search" type="search" maxLength={254} placeholder="Search by email" aria-label="Search by email" className="max-w-xs" />
        <Button disabled={busy}>Search</Button>
        <select aria-label="Subscription status" className="rounded-md border bg-white px-3 text-sm" disabled={busy}
          value={query.status || ""} onChange={event => reload({ page: 1, status: event.target.value || undefined })}>
          <option value="">All statuses</option>
          <option value="subscribed">Subscribed</option>
          <option value="unsubscribed">Unsubscribed</option>
        </select>
        <Button type="button" variant="outline" disabled={busy || !result?.items.length} onClick={() => performAction("export")}>Export CSV</Button>
      </form>
      {error && !selected && <p role="alert">{error} <button className="underline" onClick={() => reload()}>Reload list</button></p>}
      {!result && !error && <p role="status">Loading subscribers...</p>}
      {result && <>
        <div className="overflow-auto rounded-xl border bg-white">
          <table className="w-full text-left text-sm whitespace-nowrap [&_td]:p-4 [&_th]:p-4">
            <thead className="bg-slate-50"><tr><th>Email</th><th>Source</th><th>Subscribed</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {result.items.map(item => (
                <tr key={item._id} className="border-t">
                  <td>{item.email}</td><td>{item.source}</td>
                  <td>{new Date(item.subscribedAt).toLocaleString()}</td><td>{item.status}</td>
                  <td>{item.status === "subscribed"
                    ? <Button variant="outline" onClick={() => { setError(""); setSelected(item); }}>Unsubscribe</Button>
                    : new Date(item.unsubscribedAt).toLocaleDateString()}</td>
                </tr>
              ))}
              {!result.items.length && <tr><td colSpan={5}>No matching subscribers.</td></tr>}
            </tbody>
          </table>
        </div>
        <TablePagination pagination={result.pagination} onPageChange={page => reload({ page })}
          onLimitChange={limit => reload({ page: 1, limit })} disabled={busy} />
      </>}
      <ConfirmDialog open={!!selected} onOpenChange={() => { setSelected(null); setError(""); }}
        title="Unsubscribe this address?" description={selected?.email} confirmLabel="Unsubscribe"
        loading={busy} error={error} onConfirm={() => performAction("unsubscribe")} />
    </div>
  );
}
