import type { CallSummary } from '../types/call';

interface CallSummaryCardProps {
  summary: CallSummary;
  onDismiss: () => void;
}

export function CallSummaryCard({ summary, onDismiss }: CallSummaryCardProps) {
  return (
    <div
      id="call-summary-card"
      role="region"
      aria-labelledby="call-summary-title"
      className="w-full flex flex-col gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-low border border-light-outline-variant text-left transition-opacity duration-surface-enter ease-surface-enter"
    >
      <div className="flex items-start justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <span
            className="material-symbols-outlined material-symbols-filled text-headline-md text-success"
            aria-hidden="true"
          >
            check_circle
          </span>
          <div className="flex flex-col">
            <h2
              id="call-summary-title"
              className="font-headline text-label-lg text-light-on-surface"
            >
              Call Summary &amp; Confirmation
            </h2>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Book a Test Drive Voice Agent
            </span>
          </div>
        </div>
        <button
          id="call-summary-dismiss"
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss call summary"
          className="inline-flex items-center justify-center p-gutter-xs rounded-full text-light-on-surface-variant hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer transition-colors duration-state-change ease-state-change"
        >
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            close
          </span>
        </button>
      </div>

      <p
        id="call-summary-note"
        className="font-body text-body-md text-light-on-surface-variant text-pretty"
      >
        Your voice session has ended. Any test drive details confirmed with the agent have been
        recorded.
      </p>

      <dl className="grid grid-cols-2 gap-gutter-md pt-gutter-md border-t border-light-outline-variant/60">
        <div className="flex flex-col gap-gutter-xs">
          <dt className="font-label text-label-sm text-light-on-surface-variant">Status</dt>
          <dd>
            <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm">
              Confirmed
            </span>
          </dd>
        </div>
        <div className="flex flex-col gap-gutter-xs">
          <dt className="font-label text-label-sm text-light-on-surface-variant">Call Duration</dt>
          <dd
            id="call-summary-duration"
            className="font-mono text-mono-sm text-light-on-surface tabular-nums"
          >
            {summary.durationLabel}
          </dd>
        </div>
      </dl>
    </div>
  );
}
