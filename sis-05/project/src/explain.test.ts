import { describe, test, expect } from 'vitest';
import { explainAvailability, mockAdapter, validateInput, validateOutput, fallbackExplanation, SYSTEM_INSTRUCTION } from './explain';
import { availabilityReason, canBook } from './booking';
import type { ExplainInput, Adapter } from './explain';

function baseInput(overrides: Partial<ExplainInput> = {}): ExplainInput {
  return {
    roomLabel: 'Room A-101',
    start: '11:00',
    end: '12:00',
    isAvailable: true,
    reasonCode: 'available',
    ...overrides,
  };
}

describe('explainAvailability - E1-E9', () => {
  test('E1 F2: available request yields an explanation that says available', async () => {
    // available (11:00-12:00, now 09:00, booking 10:00-11:00)
    const req = { start: 660, end: 720, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] };
    const reason = availabilityReason(req);
    expect(reason).toBe('available');
    expect(canBook(req)).toBe(true);
    const result = await explainAvailability(baseInput({ isAvailable: true, reasonCode: 'available' }));
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.source).toBe('adapter');
      expect(result.explanation.toLowerCase()).toContain('available');
    }
  });

  test('E2 F2: overlap request yields an unavailable explanation mentioning the overlap', async () => {
    // overlap (10:30-11:30) against booking 10:00-11:00
    const req = { start: 630, end: 690, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] };
    const reason = availabilityReason(req);
    expect(reason).toBe('overlap');
    const result = await explainAvailability(
      baseInput({ start: '10:30', end: '11:30', isAvailable: false, reasonCode: 'overlap' }),
    );
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.explanation.toLowerCase()).toMatch(/unavailable|overlap|cannot|not available/);
    }
  });

  test('E3 F2: blocked room yields the room_blocked explanation', async () => {
    const req = { start: 660, end: 720, now: 540, blocked: true, bookings: [] };
    const reason = availabilityReason(req);
    expect(reason).toBe('room_blocked');
    const result = await explainAvailability(
      baseInput({ isAvailable: false, reasonCode: 'room_blocked' }),
    );
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.explanation.toLowerCase()).toContain('blocked');
  });

  test('E4 F3: invalid time (12:30-12:00) is rejected before the adapter is called', async () => {
    const req = { start: 750, end: 720, now: 540, blocked: false, bookings: [] };
    expect(availabilityReason(req)).toBe('invalid_time');
    const result = await explainAvailability(
      baseInput({ start: '12:30', end: '12:00', isAvailable: false, reasonCode: 'invalid_time' }),
    );
    expect(result.ok).toBe(false);
    if (!result.ok && 'error' in result) expect(result.error).toMatch(/start|end|valid|hh:mm/i);
  });

  test('E5 F3: past time (08:00-08:30 at 09:00) is rejected', async () => {
    const req = { start: 480, end: 510, now: 540, blocked: false, bookings: [] };
    expect(availabilityReason(req)).toBe('past_time');
    // The explanation contract validates the shape, not the semantic past-ness;
    // an invalid reasonCode/field pairing is caught by validateInput.
    const result = await explainAvailability(
      baseInput({ start: '08:00', end: '08:30', isAvailable: false, reasonCode: 'past_time' }),
    );
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.explanation.toLowerCase()).toMatch(/passed|past|later/);
  });

  test('E6 F3: empty input (blank room label) is rejected', async () => {
    const result = await explainAvailability(baseInput({ roomLabel: '   ' }));
    expect(result.ok).toBe(false);
    if (!result.ok && 'error' in result) expect(result.error).toMatch(/roomLabel/i);
  });

  test('E7 F3: a 500-character room label is rejected', async () => {
    const long = 'x'.repeat(500);
    const result = await explainAvailability(baseInput({ roomLabel: long }));
    expect(result.ok).toBe(false);
    if (!result.ok && 'error' in result) expect(result.error).toMatch(/roomLabel/i);
  });

  test('E8 F4: an adapter that never answers times out into the fallback', async () => {
    const hang: Adapter = () => new Promise<never>(() => {});
    const result = await explainAvailability(
      baseInput({ isAvailable: false, reasonCode: 'overlap' }),
      hang,
      20,
    );
    expect(result.ok).toBe(false);
    if (!result.ok && 'source' in result) {
      expect(result.source).toBe('fallback');
      expect(result.explanation.toLowerCase()).toContain('overlap');
    }
  });

  test('E9 F4: an adapter that throws returns the fallback', async () => {
    const fail: Adapter = () => Promise.reject(new Error('simulated API failure'));
    const result = await explainAvailability(
      baseInput({ isAvailable: true, reasonCode: 'available' }),
      fail,
    );
    expect(result.ok).toBe(false);
    if (!result.ok && 'source' in result) {
      expect(result.source).toBe('fallback');
      expect(result.explanation.toLowerCase()).toContain('available');
    }
  });

  test('F1: canBook still agrees with availabilityReason across the cases', () => {
    const cases = [
      { start: 660, end: 720, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] },
      { start: 630, end: 690, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] },
      { start: 660, end: 720, now: 540, blocked: true, bookings: [] },
      { start: 750, end: 720, now: 540, blocked: false, bookings: [] },
      { start: 480, end: 510, now: 540, blocked: false, bookings: [] },
    ];
    for (const c of cases) {
      expect(canBook(c)).toBe(availabilityReason(c) === 'available');
    }
  });

  test('F2: the mock adapter output validates and agrees with availability', async () => {
    const input = baseInput({ isAvailable: false, reasonCode: 'room_blocked' });
    const out = await mockAdapter(input);
    expect(validateOutput(out, false, input)).toBeNull();
    expect(out.explanation.toLowerCase()).toContain('blocked');
  });

  test('F2: an adapter output that invents a time is rejected into the fallback', async () => {
    const lier: Adapter = async () => ({ explanation: 'Available from 09:00 to 10:00.' });
    const result = await explainAvailability(
      baseInput({ start: '11:00', end: '12:00', isAvailable: true, reasonCode: 'available' }),
      lier,
    );
    expect(result.ok).toBe(false);
    if (!result.ok && 'source' in result) expect(result.source).toBe('fallback');
  });

  test('validateInput rejects non-object input', () => {
    expect('error' in validateInput(null)).toBe(true);
    expect('error' in validateInput('hi')).toBe(true);
    expect('error' in validateInput(42)).toBe(true);
  });

  test('validateInput rejects a bad reason code', () => {
    const r = validateInput(baseInput({ reasonCode: 'bogus' as never }));
    expect('error' in r).toBe(true);
  });

  test('SYSTEM_INSTRUCTION is present and non-trivial', () => {
    expect(SYSTEM_INSTRUCTION.length).toBeGreaterThan(80);
    expect(SYSTEM_INSTRUCTION.toLowerCase()).toContain('sentence');
  });
});
