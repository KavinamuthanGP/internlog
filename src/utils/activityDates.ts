// Date inputs store local calendar dates, not UTC timestamps.
export function isInRecentCalendarWeek(value: unknown, today: Date): boolean {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(today.getTime())) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(0);
  date.setFullYear(year, month - 1, day);
  date.setHours(0, 0, 0, 0);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return false;
  const start = new Date(today);
  start.setDate(start.getDate() - 6);
  const calendarKey = (date: Date) => date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  return calendarKey(date) >= calendarKey(start) && calendarKey(date) <= calendarKey(today);
}
