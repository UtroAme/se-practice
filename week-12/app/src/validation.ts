// Week 12 - validation (README 3.3, rule 1).
// Turns the raw form strings into minutes, or returns `invalid_time` with a message.
// No booking rules here: the order past_time -> too_long -> room_blocked -> overlap lives in booking.ts.

export const DAY_END = 1440; // 24:00 in minutes

const HH_MM = /^([01]\d|2[0-3]):([0-5]\d)$/;
const WHOLE_NUMBER = /^-?\d+$/;

export type RawRequest = {
  start: string;            // "HH:MM"
  durationMinutes: string;  // what the user typed
  now: string;              // "HH:MM"
};

export type Validated =
  | { ok: true; start: number; end: number; now: number; durationMinutes: number }
  | { ok: false; reasonCode: 'invalid_time'; message: string };

export function toMinutes(value: string): number | null {
  const m = HH_MM.exec(value.trim());
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

export function fmt(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}

const DURATION_MESSAGE = 'Enter a duration from 1 to 120 minutes.';

// Rule 1: the duration is not a whole number, or is 0 or less, or the end is after 24:00.
// A start or current time that is not HH:MM is also rule 1: there is no interval to check.
export function validateRequest(raw: RawRequest): Validated {
  const start = toMinutes(raw.start ?? '');
  const now = toMinutes(raw.now ?? '');
  if (start === null) {
    return { ok: false, reasonCode: 'invalid_time', message: 'Enter the start time as HH:MM.' };
  }
  if (now === null) {
    return { ok: false, reasonCode: 'invalid_time', message: 'Enter the current time as HH:MM.' };
  }
  const text = (raw.durationMinutes ?? '').trim();
  if (!WHOLE_NUMBER.test(text)) {
    return { ok: false, reasonCode: 'invalid_time', message: DURATION_MESSAGE };
  }
  const durationMinutes = Number(text);
  if (durationMinutes <= 0) {
    return { ok: false, reasonCode: 'invalid_time', message: DURATION_MESSAGE };
  }
  const end = start + durationMinutes;
  if (end > DAY_END) {
    return { ok: false, reasonCode: 'invalid_time', message: 'The booking must end by 24:00.' };
  }
  return { ok: true, start, end, now, durationMinutes };
}
