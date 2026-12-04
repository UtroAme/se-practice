import { describe, test, expect } from 'vitest';
import { toMinutes, fmt, isValidInterval } from './time';

describe('time adapter', () => {
  test('toMinutes converts "HH:MM" to minutes, including 24:00', () => {
    expect(toMinutes('00:00')).toBe(0);
    expect(toMinutes('09:30')).toBe(570);
    expect(toMinutes('24:00')).toBe(1440);
  });

  test('fmt is the inverse of toMinutes', () => {
    expect(fmt(570)).toBe('09:30');
    expect(fmt(toMinutes('13:05'))).toBe('13:05');
  });

  test('isValidInterval: start before end, inside the day', () => {
    expect(isValidInterval(660, 720)).toBe(true);
    expect(isValidInterval(1380, 1440)).toBe(true);
    expect(isValidInterval(720, 720)).toBe(false);
    expect(isValidInterval(750, 720)).toBe(false);
    expect(isValidInterval(-1, 60)).toBe(false);
    expect(isValidInterval(1380, 1441)).toBe(false);
  });
});
