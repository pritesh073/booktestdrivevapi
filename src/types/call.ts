export type CallState =
  | 'idle'
  | 'connecting'
  | 'in-call'
  | 'ended'
  | 'permission-needed';

export interface CallSummary {
  durationLabel: string;
  durationMs: number;
  endedAt: number;
}
