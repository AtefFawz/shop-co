/**
 * Route-level loading UI. It is shown on every navigation that waits for data, so it must be
 * nearly free: static markup, one compositor-only spinner, no timers and no React state.
 */
export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] w-full items-center justify-center bg-app text-primary"
    >
      <span className="sr-only">Loading…</span>
      <span
        aria-hidden="true"
        className="size-9 animate-spin rounded-full border-2 border-border border-t-action motion-reduce:animate-none"
      />
    </div>
  );
}
