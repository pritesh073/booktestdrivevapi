interface MicErrorAlertProps {
  message: string;
  onDismiss: () => void;
}

export function MicErrorAlert({ message, onDismiss }: MicErrorAlertProps) {
  return (
    <div
      id="mic-error-alert"
      role="alert"
      data-component-id="alert-error"
      data-component-type="alert"
      data-component-variant="error"
      className="w-full flex items-start gap-gutter-md p-gutter-md rounded-lg bg-light-error-container text-light-on-error-container border border-light-error/20 text-left"
    >
      <span className="material-symbols-outlined text-body-lg shrink-0" aria-hidden="true">
        mic_off
      </span>
      <span id="mic-error-text" className="font-body text-body-md flex-1">
        {message}
      </span>
      <button
        id="mic-error-dismiss"
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss message"
        className="inline-flex items-center justify-center p-gutter-xs rounded-full text-light-on-error-container hover:bg-light-error/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error cursor-pointer transition-colors duration-state-change ease-state-change"
      >
        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
          close
        </span>
      </button>
    </div>
  );
}
