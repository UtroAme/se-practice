// Week 11 - Explain availability: the contract, the mock adapter, and explainAvailability.
// The deterministic checker (canBook / availabilityReason) decides. The adapter only explains.
// When the adapter fails or times out, a deterministic fallback is shown instead.

import type { ReasonCode } from './booking';

// --- The contract (README 3.2) -------------------------------------------------

export type ExplainInput = {
  roomLabel: string;   // 1-60 chars after trimming
  start: string;       // "HH:MM"
  end: string;         // "HH:MM"
  isAvailable: boolean; // from canBook, never changed here
  reasonCode: ReasonCode; // from availabilityReason
};

export type ExplainOutput = {
  explanation: string;
};

export type ExplainResult =
  | { ok: true; source: 'adapter'; explanation: string }
  | { ok: false; source: 'fallback'; explanation: string }
  | { ok: false; error: string }; // invalid input, never thrown

export type Adapter = (input: ExplainInput) => Promise<ExplainOutput>;

// The instruction a real server-side model would receive (Task 4, Part 4).
// Chosen from three candidates after comparison; kept here so the real adapter
// (optional, server-side only) can reuse it.
export const SYSTEM_INSTRUCTION =
  'You explain a room-availability decision in at most two sentences. ' +
  'Use only the facts given in the input: the room label, the start and end ' +
  'times, the availability status, and the reason code. Never invent a booking, ' +
  'a time, a person, or a rule. Never override the isAvailable status. ' +
  'If the reason is "overlap", mention that the requested time overlaps an ' +
  'existing booking without naming any time not in the input. Keep it friendly ' +
  'and student-facing.';

export const FALLBACK_TIMEOUT_MS = 2000;

// --- Validation ----------------------------------------------------------------

const HH_MM = /^\d{2}:\d{2}$/;

function toMinutes(value: string): number {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
}

export function validateInput(input: unknown): ExplainInput | { error: string } {
  if (typeof input !== 'object' || input === null) return { error: 'input must be an object' };
  const r = input as Record<string, unknown>;
  const roomLabel = typeof r.roomLabel === 'string' ? r.roomLabel.trim() : '';
  if (roomLabel.length < 1) return { error: 'roomLabel must be 1-60 characters after trimming' };
  if (roomLabel.length > 60) return { error: 'roomLabel must be 1-60 characters after trimming' };
  if (typeof r.start !== 'string' || !HH_MM.test(r.start)) return { error: 'start must be "HH:MM"' };
  if (typeof r.end !== 'string' || !HH_MM.test(r.end)) return { error: 'end must be "HH:MM"' };
  const sm = toMinutes(r.start);
  const em = toMinutes(r.end);
  if (!(0 <= sm && sm < em && em <= 1440)) return { error: 'start must be before end, within the day' };
  if (typeof r.isAvailable !== 'boolean') return { error: 'isAvailable must be a boolean' };
  if (typeof r.reasonCode !== 'string' || !REASON_CODES.has(r.reasonCode as ReasonCode)) {
    return { error: 'reasonCode must be one of the six codes' };
  }
  return {
    roomLabel,
    start: r.start,
    end: r.end,
    isAvailable: r.isAvailable,
    reasonCode: r.reasonCode as ReasonCode,
  };
}

const REASON_CODES = new Set<ReasonCode>([
  'available', 'invalid_time', 'past_time', 'too_long', 'room_blocked', 'overlap',
]);

export function validateOutput(out: unknown, isAvailable: boolean, input: ExplainInput): string | null {
  if (typeof out !== 'object' || out === null) return 'adapter output must be an object';
  const explanation = (out as Record<string, unknown>).explanation;
  if (typeof explanation !== 'string') return 'explanation must be a string';
  const text = explanation.trim();
  if (text.length === 0) return 'explanation must not be empty';
  if (text.length > 280) return 'explanation must be at most 280 characters';
  // At most two sentences.
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  if (sentences.length > 2) return 'explanation must be at most two sentences';
  // Must agree with isAvailable.
  const saysAvailable = /\bavailable\b/i.test(text);
  const saysUnavailable = /\bunavailable\b|\bnot available\b|cannot|can't|blocked|overlap|invalid|too long|past/i.test(text);
  if (isAvailable && saysUnavailable && !saysAvailable) return 'explanation contradicts availability';
  if (!isAvailable && saysAvailable && !saysUnavailable) return 'explanation contradicts availability';
  // Must not name a time not present in the input.
  const timesInText = text.match(/\b\d{1,2}:\d{2}\b/g) || [];
  const allowed = new Set([input.start, input.end]);
  for (const t of timesInText) {
    if (!allowed.has(t)) return `explanation names a time not in the input: ${t}`;
  }
  return null;
}

// --- Fallback (deterministic, from the reason code) ----------------------------

export function fallbackExplanation(reasonCode: ReasonCode, roomLabel: string, start: string, end: string): string {
  switch (reasonCode) {
    case 'available':
      return `${roomLabel} is available from ${start} to ${end}.`;
    case 'invalid_time':
      return `The requested time for ${roomLabel} is not valid. Please check the start and end.`;
    case 'past_time':
      return `The start time for ${roomLabel} has already passed. Choose a later start.`;
    case 'too_long':
      return `A booking for ${roomLabel} may last at most two hours. Shorten the request.`;
    case 'room_blocked':
      return `${roomLabel} is blocked and cannot be booked for ${start} to ${end}.`;
    case 'overlap':
      return `${roomLabel} is unavailable from ${start} to ${end} because it overlaps an existing booking.`;
  }
}

// --- Mock adapter --------------------------------------------------------------
// Builds an explanation from the structured input with no network and no key.
export const mockAdapter: Adapter = async (input) => {
  const text = fallbackExplanation(input.reasonCode, input.roomLabel, input.start, input.end);
  return { explanation: text };
};

// --- explainAvailability -------------------------------------------------------
// Validates input, calls the adapter with a timeout, validates output, and returns
// either the model's explanation or a deterministic fallback. Never changes isAvailable.
export async function explainAvailability(
  rawInput: unknown,
  adapter: Adapter = mockAdapter,
  timeoutMs: number = FALLBACK_TIMEOUT_MS,
): Promise<ExplainResult> {
  const checked = validateInput(rawInput);
  if ('error' in checked) return { ok: false, error: checked.error };
  const input = checked;

  const fb = fallbackExplanation(input.reasonCode, input.roomLabel, input.start, input.end);

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const result = await Promise.race([
      adapter(input),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('timeout')), timeoutMs);
      }),
    ]);
    const err = validateOutput(result, input.isAvailable, input);
    if (err) return { ok: false, source: 'fallback', explanation: fb };
    return { ok: true, source: 'adapter', explanation: (result as ExplainOutput).explanation };
  } catch {
    return { ok: false, source: 'fallback', explanation: fb };
  } finally {
    if (timer) clearTimeout(timer);
  }
}
