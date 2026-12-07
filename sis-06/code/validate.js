// validate.js — input validation only. No state, no DOM.
// Turns the raw text from the form into clean values, or returns the error message.

export const NAME_MIN = 2;
export const NAME_MAX = 30;
export const SEATS_MIN = 1;
export const SEATS_MAX = 4;

export const MSG_NAME = `Enter a name of ${NAME_MIN} to ${NAME_MAX} characters`;
export const MSG_SEATS = `Choose ${SEATS_MIN} to ${SEATS_MAX} seats`;

/**
 * @param {string} rawName  text from the name field
 * @param {string} rawSeats text from the seats field
 * @returns {{ok: true, name: string, seats: number} | {ok: false, message: string}}
 */
export function validateRequest(rawName, rawSeats) {
  const name = String(rawName ?? "").trim();
  if (name.length < NAME_MIN || name.length > NAME_MAX) {
    return { ok: false, message: MSG_NAME };
  }

  const seats = Number(String(rawSeats ?? "").trim());
  if (String(rawSeats ?? "").trim() === "" || !Number.isInteger(seats) || seats < SEATS_MIN || seats > SEATS_MAX) {
    return { ok: false, message: MSG_SEATS };
  }

  return { ok: true, name, seats };
}
