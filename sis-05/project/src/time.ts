// Time adapter: converts between the UI's "HH:MM" strings and the minutes-from-midnight
// numbers the booking rules use, and holds the one shared interval check.
// App.tsx, booking.ts and explain.ts import from here instead of keeping their own copies.

export const DAY_MINUTES = 1440;

/** "HH:MM" -> minutes from midnight ("24:00" -> 1440). */
export function toMinutes(value: string): number {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
}

/** minutes from midnight -> "HH:MM". */
export function fmt(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}

/** true when start is before end and both are inside the day (0..1440). */
export function isValidInterval(start: number, end: number): boolean {
  return 0 <= start && start < end && end <= DAY_MINUTES;
}
