import type { CallState } from '../types/call';

interface CallIconProps {
  callState: CallState;
}

export function CallIcon({ callState }: CallIconProps) {
  const isInCall = callState === 'in-call';

  return (
    <div
      className={`w-20 h-20 rounded-xl flex items-center justify-center border transition-colors duration-surface-enter ease-surface-enter ${
        isInCall
          ? 'bg-success-container text-success border-success/20'
          : 'bg-light-secondary-container text-light-primary border-light-outline-variant'
      }`}
    >
      <svg
        className="w-10 h-10"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        <path d="M14.05 2a9 9 0 0 1 8 7.94" />
        <path d="M14.05 6A5 5 0 0 1 18 10" />
      </svg>
    </div>
  );
}
