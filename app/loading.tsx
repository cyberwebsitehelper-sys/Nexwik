export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/60 text-foreground backdrop-blur-sm"
    >
      <div className="flex items-center justify-center rounded-full border border-border bg-card/80 p-5 shadow-lg">
        <span
          aria-hidden="true"
          className="h-10 w-10 animate-spin rounded-full border-4 border-brand/20 border-t-brand motion-reduce:animate-none"
        />
      </div>
      <span className="sr-only">Loading page, please wait.</span>
    </div>
  )
}
