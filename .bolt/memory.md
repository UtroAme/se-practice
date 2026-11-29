# Project memory

## Product intent & audience

- Room availability checking tool with a React UI (App.tsx) and an explanation module (src/explain.ts).
- Users select a room and time parameters to check availability; the app shows a result, a reason, and a human-readable explanation.

## Brand personality & voice

- UI distinguishes successful adapter responses from fallback explanations by labeling fallbacks explicitly as "fallback".

## Visual design & UX direction

- Controlled React inputs: room, current time, start, end, and two checkboxes.
- Result, reason, and explanation are rendered as distinct pieces of state.
- Explanation renders when `explanation.explanation` is truthy (not gated on `ok`), so fallback text is still visible to users.
- Any input change clears stale result/reason/explanation states to avoid showing outdated decisions.

## Decisions, constraints & rationale

- `ExplainResult` is a discriminated union: `{ ok: true; explanation: string }` vs `{ ok: false; error: string }`.
- Fallback return paths in explain.ts return `ok: false` so fallbacks are distinguishable from successful adapter responses, while still being displayed.
- Tests must narrow union variants before accessing `.error` or `.explanation` (e.g. `'error' in result` guard) to satisfy TypeScript build.
- Test suite has 34 tests; TypeScript build must compile cleanly alongside passing tests.

## Open questions & assumptions

- Nature and list of "adapters" in the explanation module not fully known.
- Semantic meaning of the two checkboxes is not yet confirmed.
- Full scope of input fields beyond those referenced is assumed to match the listed set.