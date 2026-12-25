import { CallIcon } from './components/CallIcon';
import { CallStatusBadge } from './components/CallStatusBadge';
import { CallSummaryCard } from './components/CallSummaryCard';
import { MicErrorAlert } from './components/MicErrorAlert';
import { useVapiCall } from './hooks/useVapiCall';

export default function App() {
  const {
    callState,
    errorMessage,
    callSummary,
    toggleCall,
    dismissError,
    dismissSummary,
  } = useVapiCall();

  const isInCall = callState === 'in-call';
  const isConnecting = callState === 'connecting';

  const buttonClass = isInCall
    ? 'w-full sm:w-auto min-w-60 inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-lg bg-light-error text-light-on-error hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap shrink-0'
    : 'w-full sm:w-auto min-w-60 inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-lg bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap shrink-0';

  const buttonLabel = isConnecting
    ? 'Connecting…'
    : isInCall
      ? 'End Call'
      : 'Call Now';

  const buttonIcon = isInCall ? 'call_end' : 'call';

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center px-page-margin py-section bg-light-surface text-light-on-surface">
      <section className="w-full max-w-lg flex flex-col items-center text-center gap-gutter-lg">
        <CallIcon callState={callState} />

        <div className="flex flex-col items-center gap-gutter-sm">
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Book a Test Drive
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Talk to our voice agent to book your test drive in seconds.
          </p>
        </div>

        <CallStatusBadge callState={callState} />

        <div className="w-full flex flex-col items-center gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/60">
          <button
            id="call-toggle-btn"
            data-component-id={isInCall ? 'button-destructive' : 'button-with-icon'}
            data-component-type="button"
            data-component-variant={isInCall ? 'destructive' : 'with-icon'}
            type="button"
            disabled={isConnecting}
            onClick={() => void toggleCall()}
            className={buttonClass}
          >
            <span
              id="call-btn-icon"
              className="material-symbols-outlined text-label-lg"
              aria-hidden="true"
            >
              {buttonIcon}
            </span>
            <span id="call-btn-label" className="font-label text-label-lg">
              {buttonLabel}
            </span>
          </button>

          {errorMessage && (
            <MicErrorAlert message={errorMessage} onDismiss={dismissError} />
          )}

          {callSummary && (
            <CallSummaryCard summary={callSummary} onDismiss={dismissSummary} />
          )}
        </div>
      </section>
    </main>
  );
}
