import { Button } from "@/components/ui/button";

export default function ErrorState({ children = "Content is temporarily unavailable.", onRetry }) {
  const message = <p role="alert" className="py-6 text-sm">{children}</p>;

  if (!onRetry) return message;

  return (
    <div>
      {message}
      <Button type="button" variant="outline" onClick={onRetry}>Retry</Button>
    </div>
  );
}
