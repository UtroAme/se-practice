// ui.js — user-facing output only: builds the message text and updates the page.
// Wires the form to validate.js and logic.js.

import { validateRequest } from "./validate.js";
import { createEvent, reserve, seatsLeft } from "./logic.js";

/** The one-line message the user sees for a decision from logic.js. */
export function messageFor(result) {
  switch (result.reason) {
    case "ok":
      return `Reserved ${result.seats} seat(s) for ${result.name}. Seats left: ${result.left}`;
    case "duplicate":
      return `${result.name} already has a reservation`;
    case "full":
      return "The event is full";
    case "not-enough":
      return `Only ${result.left} seat(s) left`;
    default:
      return "Something went wrong";
  }
}

/** Validation + decision + message in one call: what the form does on submit. */
export function handleRequest(event, rawName, rawSeats) {
  const v = validateRequest(rawName, rawSeats);
  if (!v.ok) {
    return { status: "REJECTED", message: v.message, left: seatsLeft(event) };
  }
  const result = reserve(event, v.name, v.seats);
  return { status: result.status, message: messageFor(result), left: result.left };
}

function render(doc, event, outcome) {
  doc.getElementById("left").textContent = String(seatsLeft(event));
  if (outcome) {
    const msg = doc.getElementById("message");
    msg.textContent = outcome.message;
    msg.className = outcome.status === "CONFIRMED" ? "ok" : "error";
  }
  const list = doc.getElementById("list");
  list.replaceChildren(
    ...event.reservations.map((r) => {
      const li = doc.createElement("li");
      li.textContent = `${r.name} — ${r.seats}`;
      return li;
    })
  );
}

export function start(doc) {
  const event = createEvent();
  const form = doc.getElementById("form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const outcome = handleRequest(event, form.name.value, form.seats.value);
    render(doc, event, outcome);
    if (outcome.status === "CONFIRMED") form.reset();
  });
  render(doc, event, null);
}

if (typeof document !== "undefined") {
  start(document);
}
