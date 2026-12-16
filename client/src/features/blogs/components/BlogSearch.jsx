import { Search, X } from "lucide-react";

export default function BlogSearch({ value, onChange, onSubmit, onClear }) {
  return (
    <form role="search" className="mt-7 flex items-center gap-2 rounded-full border border-slate-300 p-1 pl-3 focus-within:ring-2 focus-within:ring-home-teal sm:gap-4 sm:pl-5"
      onSubmit={(event) => { event.preventDefault(); onSubmit(value.trim()); }}>
      <Search aria-hidden="true" className="hidden size-5 shrink-0 sm:block" />
      <input type="search" aria-label="Search aviation articles" maxLength={100} value={value}
        onChange={(event) => onChange(event.target.value)} placeholder="Search aviation articles..."
        className="min-w-0 flex-1 text-sm outline-none sm:text-base [&::-webkit-search-cancel-button]:hidden" />
      {value && <button type="button" className="grid size-11 place-items-center" aria-label="Clear search" onClick={onClear}><X size={18} /></button>}
      <button type="submit" className="min-h-11 rounded-full bg-home-coral px-4 text-sm font-semibold text-white [text-shadow:0_1px_2px_#8b1524] hover:bg-home-teal sm:px-10">Search</button>
    </form>
  );
}
