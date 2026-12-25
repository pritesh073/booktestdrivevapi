import type { CallState } from '../types/call';

interface CallStatusBadgeProps {
  callState: CallState;
}

const STATUS_STYLES: Record<
  CallState,
  {
    label: string;
    variant: string;
    badgeClass: string;
    dotClass: string;
  }
> = {
  idle: {
    label: 'Idle',
    variant: 'status',
    badgeClass:
      'inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-light-surface-container border border-light-outline-variant text-light-on-surface-variant transition-colors duration-surface-enter ease-surface-enter',
    dotClass: 'w-2 h-2 rounded-full bg-light-outline',
  },
  connecting: {
    label: 'Connecting…',
    variant: 'status',
    badgeClass:
      'inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container transition-colors duration-surface-enter ease-surface-enter',
    dotClass: 'w-2 h-2 rounded-full bg-light-secondary animate-pulse',
  },
  'in-call': {
    label: 'In call',
    variant: 'success',
    badgeClass:
      'inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-success-container text-on-success-container transition-colors duration-surface-enter ease-surface-enter',
    dotClass: 'w-2 h-2 rounded-full bg-success animate-pulse',
  },
  ended: {
    label: 'Ended',
    variant: 'status',
    badgeClass:
      'inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-light-surface-container border border-light-outline-variant text-light-on-surface-variant transition-colors duration-surface-enter ease-surface-enter',
    dotClass: 'w-2 h-2 rounded-full bg-light-outline',
  },
  'permission-needed': {
    label: 'Permission needed',
    variant: 'status',
    badgeClass:
      'inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-light-error-container border border-light-error/20 text-light-on-error-container transition-colors duration-surface-enter ease-surface-enter',
    dotClass: 'w-2 h-2 rounded-full bg-light-error',
  },
};

export function CallStatusBadge({ callState }: CallStatusBadgeProps) {
  const style = STATUS_STYLES[callState];

  return (
    <span
      id="call-status-badge"
      data-component-id="badge-status"
      data-component-type="badge"
      data-component-variant={style.variant}
      role="status"
      aria-live="polite"
      className={style.badgeClass}
    >
      <span id="call-status-dot" className={style.dotClass} aria-hidden="true" />
      <span id="call-status-text" className="font-label text-label-sm">
        {style.label}
      </span>
    </span>
  );
}
