export default function Loading() {
  return (
    <div className="container-shell pt-40 pb-24" role="status" aria-live="polite">
      <div className="h-3 w-28 bg-[var(--bg-soft)]" />
      <div className="mt-6 h-16 w-2/3 max-w-xl bg-[var(--bg-soft)]" />
      <div className="mt-4 h-4 w-full max-w-lg bg-[var(--bg-elevated)]" />
      <div className="mt-2 h-4 w-4/5 max-w-md bg-[var(--bg-elevated)]" />
      <span className="sr-only">Loading page…</span>
    </div>
  );
}
