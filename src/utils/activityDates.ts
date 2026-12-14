export function localDateValue(date = new Date()): string {
  return [String(date.getFullYear()).padStart(4, '0'), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

const dateOnly = /^\d{4}-\d{2}-\d{2}$/;

function parseRecordDate(value: string): Date {
  if (!dateOnly.test(value)) return new Date(value);
  const date = new Date(value + 'T00:00:00Z');
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) return new Date(NaN);
  return date;
}

export function formatRecordDate(value: string): string {
  const date = parseRecordDate(value);
  return date.toLocaleDateString(undefined, dateOnly.test(value) ? { timeZone: 'UTC' } : undefined);
}

// Undated or invalid entries follow all dated entries in newest-first lists.
export function recordSortTime(value: string): number {
  const time = parseRecordDate(value).getTime();
  return Number.isFinite(time) ? time : -Infinity;
}

export function isInRecentCalendarWeek(value: unknown, today: Date): boolean {
  if (typeof value !== 'string' || !dateOnly.test(value) || !Number.isFinite(parseRecordDate(value).getTime()) || !Number.isFinite(today.getTime())) return false;
  const start = new Date(today);
  start.setDate(start.getDate() - 6);
  return value >= localDateValue(start) && value <= localDateValue(today);
}
