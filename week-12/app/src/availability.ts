// Week 12 - the availability calculation for the common contract (README 3).
// booking.ts (availabilityReason, canBook) is reused unchanged; this file adds the fixed data,
// the start + duration input and the message. Deterministic, no UI code.

import { availabilityReason } from './booking';
import type { Interval, ReasonCode } from './booking';
import { validateRequest, fmt } from './validation';

export const ROOM_NAME = 'Room A-101';

// README 3.1: the fixed, fictional bookings. Frozen so a check can never change them (SC5, T8).
export const BOOKINGS: ReadonlyArray<Readonly<Interval & { id: string }>> = Object.freeze([
  Object.freeze({ id: 'B1', start: 600, end: 660 }), // 10:00-11:00
  Object.freeze({ id: 'B2', start: 840, end: 900 }), // 14:00-15:00
]);

export type AvailabilityInput = {
  start: string;           // "HH:MM"
  durationMinutes: string; // raw text from the form
  roomBlocked: boolean;
  now: string;             // "HH:MM"
  bookings: ReadonlyArray<Interval>;
};

export type AvailabilityOutput = {
  isAvailable: boolean;
  reasonCode: ReasonCode;
  message: string;
};

// The rules of README 3.3, in order: 1 validation (validation.ts), then 2-6 via availabilityReason.
export function checkAvailability(input: AvailabilityInput): AvailabilityOutput {
  const v = validateRequest({ start: input.start, durationMinutes: input.durationMinutes, now: input.now });
  if (!v.ok) {
    return { isAvailable: false, reasonCode: v.reasonCode, message: v.message };
  }
  const bookings = input.bookings.map(b => ({ start: b.start, end: b.end })); // read-only copy
  const reasonCode = availabilityReason({ start: v.start, end: v.end, now: v.now, blocked: input.roomBlocked, bookings });
  const clash = bookings.find(b => v.start < b.end && v.end > b.start);
  return { isAvailable: reasonCode === 'available', reasonCode, message: messageFor(reasonCode, v.start, v.end, clash) };
}

function messageFor(code: ReasonCode, start: number, end: number, clash?: Interval): string {
  switch (code) {
    case 'invalid_time': return 'Enter a duration from 1 to 120 minutes.';
    case 'past_time': return 'Choose a start time later than now.';
    case 'too_long': return 'A booking can last at most 120 minutes.';
    case 'room_blocked': return `${ROOM_NAME} is blocked.`;
    case 'overlap': return clash ? `Overlaps the booking ${fmt(clash.start)}-${fmt(clash.end)}.` : 'Overlaps an existing booking.';
    case 'available': return `${ROOM_NAME} is available ${fmt(start)}-${fmt(end)}.`;
  }
}
