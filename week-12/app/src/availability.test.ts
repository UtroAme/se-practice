// Week 12 - the eight shared cases (README 3.5) and the hostile inputs of Part 7, on the pure functions.
import { describe, test, expect } from 'vitest';
import { checkAvailability, BOOKINGS } from './availability';
import type { AvailabilityInput } from './availability';

const base = (o: Partial<AvailabilityInput> = {}): AvailabilityInput => ({
  start: '11:30', durationMinutes: '60', roomBlocked: false, now: '09:00', bookings: BOOKINGS, ...o,
});
const code = (o: Partial<AvailabilityInput> = {}) => checkAvailability(base(o)).reasonCode;

describe('README 3.5 - T1-T8', () => {
  test('T1 valid free interval 11:30 60 -> available', () => {
    const r = checkAvailability(base());
    expect(r).toEqual({ isAvailable: true, reasonCode: 'available', message: 'Room A-101 is available 11:30-12:30.' });
  });
  test('T2 overlap 10:30 60 -> overlap, names B1', () => {
    const r = checkAvailability(base({ start: '10:30' }));
    expect(r.isAvailable).toBe(false);
    expect(r.reasonCode).toBe('overlap');
    expect(r.message).toBe('Overlaps the booking 10:00-11:00.');
  });
  test('T3 blocked room -> room_blocked', () => expect(code({ roomBlocked: true })).toBe('room_blocked'));
  test('T4 duration 0 -> invalid_time', () => expect(code({ durationMinutes: '0' })).toBe('invalid_time'));
  test('T5 duration 121 -> too_long', () => expect(code({ durationMinutes: '121' })).toBe('too_long'));
  test('T6 past start 08:00 30 -> past_time', () => expect(code({ start: '08:00', durationMinutes: '30' })).toBe('past_time'));
  test('T7 adjacent 13:00 60 (ends when B2 starts) -> available', () => expect(code({ start: '13:00' })).toBe('available'));
  test('T8 bookings unchanged after T1-T7', () => {
    const before = JSON.stringify(BOOKINGS);
    ['11:30', '10:30', '08:00', '13:00'].forEach(start => checkAvailability(base({ start })));
    checkAvailability(base({ roomBlocked: true }));
    checkAvailability(base({ durationMinutes: '0' }));
    checkAvailability(base({ durationMinutes: '121' }));
    expect(JSON.stringify(BOOKINGS)).toBe(before);
    expect(BOOKINGS.map(b => b.id)).toEqual(['B1', 'B2']);
    expect(Object.isFrozen(BOOKINGS)).toBe(true);
  });
});

describe('rule order and edges (README 3.3)', () => {
  test('invalid_time before past_time', () => expect(code({ start: '08:00', durationMinutes: '0' })).toBe('invalid_time'));
  test('past_time before too_long', () => expect(code({ start: '08:00', durationMinutes: '121' })).toBe('past_time'));
  test('too_long before room_blocked', () => expect(code({ durationMinutes: '121', roomBlocked: true })).toBe('too_long'));
  test('room_blocked before overlap', () => expect(code({ start: '10:30', roomBlocked: true })).toBe('room_blocked'));
  test('start equal to now is past_time', () => expect(code({ start: '09:00' })).toBe('past_time'));
  test('120 minutes is allowed', () => expect(code({ start: '11:00', durationMinutes: '120' })).toBe('available'));
  test('ends exactly at 24:00 is allowed', () => expect(code({ start: '23:00', durationMinutes: '60' })).toBe('available'));
  test('ends after 24:00 is invalid_time', () => expect(code({ start: '23:30', durationMinutes: '60' })).toBe('invalid_time'));
  test('starts right after B1 ends (11:00) is available', () => expect(code({ start: '11:00', durationMinutes: '30' })).toBe('available'));
  test('overlap with B2 names B2', () => expect(checkAvailability(base({ start: '14:30', durationMinutes: '30' })).message).toBe('Overlaps the booking 14:00-15:00.'));
});

describe('hostile or malformed input (Part 7) -> invalid_time, never a throw', () => {
  for (const d of ['abc', '-5', '1.5', '', ' ', '<img src=x onerror=alert(1)>', '60abc', '1e2']) {
    test(`duration ${JSON.stringify(d)}`, () => {
      const r = checkAvailability(base({ durationMinutes: d }));
      expect(r.reasonCode).toBe('invalid_time');
      expect(r.isAvailable).toBe(false);
    });
  }
  test('start not HH:MM', () => expect(code({ start: '<b>x</b>' })).toBe('invalid_time'));
});
