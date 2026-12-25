export function formatDuration(ms: number): string {
  const totalSeconds = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

export function isMicrophonePermissionError(err: unknown): boolean {
  if (!err || typeof err !== 'object') {
    if (typeof err === 'string') {
      const lower = err.toLowerCase();
      return (
        lower.includes('permission') ||
        lower.includes('not allowed') ||
        lower.includes('denied') ||
        lower.includes('microphone')
      );
    }
    return false;
  }

  const record = err as Record<string, unknown>;
  const name = String(record.name ?? '').toLowerCase();
  const type = String(record.type ?? '').toLowerCase();
  const stage = String(record.stage ?? '').toLowerCase();
  const msg = String(record.message ?? record.error ?? '').toLowerCase();

  return (
    name.includes('notallowed') ||
    name.includes('permission') ||
    type.includes('notallowed') ||
    type.includes('microphone-preflight') ||
    stage.includes('microphone') ||
    msg.includes('permission') ||
    msg.includes('not allowed') ||
    msg.includes('denied') ||
    msg.includes('microphone')
  );
}
