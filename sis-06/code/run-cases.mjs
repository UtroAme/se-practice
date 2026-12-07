// run-cases.mjs — runs the test cases T1–T15 of report.md §5 against the real code
// (validate.js + logic.js + ui.js), with no browser. Usage: node run-cases.mjs
import { createEvent } from "./logic.js";
import { handleRequest } from "./ui.js";

function eventWith(...seats) {
  const ev = createEvent();
  seats.forEach((s, i) => ev.reservations.push({ name: `Org${i + 1}`, seats: s }));
  return ev;
}
function aigerimHolds2() {
  const ev = createEvent();
  ev.reservations.push({ name: "Aigerim", seats: 2 });
  return ev;
}

const cases = [
  ["T1", createEvent(), "Aigerim", "2", "CONFIRMED", "Reserved 2 seat(s) for Aigerim. Seats left: 18", 18],
  ["T2", aigerimHolds2(), "Dana", "3", "CONFIRMED", "Reserved 3 seat(s) for Dana. Seats left: 15", 15],
  ["T3", createEvent(), "Dana", "5", "REJECTED", "Choose 1 to 4 seats", 20],
  ["T4", createEvent(), "Dana", "0", "REJECTED", "Choose 1 to 4 seats", 20],
  ["T5", createEvent(), "", "2", "REJECTED", "Enter a name of 2 to 30 characters", 20],
  ["T6", createEvent(), "Arman", "2.5", "REJECTED", "Choose 1 to 4 seats", 20],
  ["T7", createEvent(), "Arman", "two", "REJECTED", "Choose 1 to 4 seats", 20],
  ["T8", aigerimHolds2(), "Aigerim", "1", "REJECTED", "Aigerim already has a reservation", 18],
  ["T9", aigerimHolds2(), " AIGERIM ", "2", "REJECTED", "AIGERIM already has a reservation", 18],
  ["T10", eventWith(4, 4, 4, 4, 2), "Bolat", "3", "REJECTED", "Only 2 seat(s) left", 2],
  ["T11", eventWith(4, 4, 4, 4, 4), "Bolat", "1", "REJECTED", "The event is full", 0],
  ["T12", createEvent(), "A".repeat(31), "1", "REJECTED", "Enter a name of 2 to 30 characters", 20],
  ["T13", eventWith(4, 4, 4, 4), "Bolat", "4", "CONFIRMED", "Reserved 4 seat(s) for Bolat. Seats left: 0", 0],
  ["T14", createEvent(), "Al", "1", "CONFIRMED", "Reserved 1 seat(s) for Al. Seats left: 19", 19],
  // T15 added after the review (finding 1): seats typed as a hex literal
  ["T15", createEvent(), "Dana", "0x2", "REJECTED", "Choose 1 to 4 seats", 20],
];

const only = process.argv.slice(2);
let pass = 0, run = 0;
for (const [id, ev, name, seats, expStatus, expMsg, expLeft] of cases) {
  if (only.length && !only.includes(id)) continue;
  run++;
  const before = JSON.stringify(ev.reservations);
  const out = handleRequest(ev, name, seats);
  const unchanged = out.status === "CONFIRMED" || JSON.stringify(ev.reservations) === before;
  const ok = out.status === expStatus && out.message === expMsg && out.left === expLeft && unchanged;
  if (ok) pass++;
  console.log(`${id} ${ok ? "PASS" : "FAIL"}  ${out.status} · "${out.message}" · ${out.left} left`
    + (ok ? "" : `   (expected ${expStatus} · "${expMsg}" · ${expLeft} left${unchanged ? "" : "; state changed"})`));
}
console.log(`${pass}/${run} passed`);
process.exitCode = pass === run ? 0 : 1;
