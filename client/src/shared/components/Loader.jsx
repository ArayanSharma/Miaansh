export default function Loader({ children = "Loading…" }) {
  return <p role="status" className="py-6 text-sm">{children}</p>;
}
