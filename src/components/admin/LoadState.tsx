import { ApiError } from "@/src/lib/admin-api";

type TProps = { error?: ApiError; onRetry: () => void };

/** Shown until the data of a page has arrived. */
export default function LoadState({ error, onRetry }: TProps) {
  if (!error) return <p className="py-8 text-muted">Loading…</p>;

  return (
    <div className="py-8" role="alert">
      <p className="mb-4">{error.message}</p>
      <button type="button" className="secondary-action" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}
