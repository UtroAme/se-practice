// logic.js — core rules only. No DOM, no parsing of raw text.
// Works on already validated values and an explicit state object.

export const CAPACITY = 20;

export function createEvent(capacity = CAPACITY) {
  return { capacity, reservations: [] };
}

export function seatsLeft(event) {
  const taken = event.reservations.reduce((sum, r) => sum + r.seats, 0);
  return event.capacity - taken;
}

function sameName(a, b) {
  return a.toLowerCase() === b.toLowerCase();
}

/**
 * Decide a validated request against the event. Mutates `event` only when CONFIRMED.
 * @returns {{status: "CONFIRMED"|"REJECTED", reason: string, name: string, seats: number, left: number}}
 */
export function reserve(event, name, seats) {
  const left = seatsLeft(event);

  if (event.reservations.some((r) => sameName(r.name, name))) {
    return { status: "REJECTED", reason: "duplicate", name, seats, left };
  }
  if (left === 0) {
    return { status: "REJECTED", reason: "full", name, seats, left };
  }
  if (seats > left) {
    return { status: "REJECTED", reason: "not-enough", name, seats, left };
  }

  event.reservations.push({ name, seats });
  return { status: "CONFIRMED", reason: "ok", name, seats, left: left - seats };
}
