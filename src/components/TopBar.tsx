export default function TopBar() {
  return (
    <header className="flex h-16 items-center justify-between gap-4 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-6">
      <div className="relative w-full max-w-md">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-foreground-muted)]"
          aria-hidden
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="search"
          placeholder="Search players, reports..."
          className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] py-2 pl-9 pr-3 text-sm text-[var(--color-foreground)] placeholder:text-[var(--color-foreground-muted)] outline-none focus:border-[var(--color-accent)]"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-lg p-2 text-[var(--color-foreground-muted)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-foreground)]"
          aria-label="Notifications"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
        </button>
        <div className="flex items-center gap-3 rounded-lg px-2 py-1 hover:bg-[var(--color-surface-elevated)]">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-surface-elevated)] text-sm font-medium">
            SC
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-medium leading-tight">Scout User</div>
            <div className="text-xs text-[var(--color-foreground-muted)] leading-tight">Head Scout</div>
          </div>
        </div>
      </div>
    </header>
  );
}
