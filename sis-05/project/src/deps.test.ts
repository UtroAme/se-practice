import { test, expect } from 'vitest';
import lock from '../package-lock.json';

// R2: the dev tools must not be on versions with published critical/high advisories
// (npm audit, Dec 2026: tinypool <=2.1.1 critical, @vitest/mocker <=4.1.11, vitest <=4.1.10,
// esbuild <=0.24.2 via vite <=6.4.3).
// Reads the versions pinned in package-lock.json, so it fails if someone pins them back.

const packages = lock.packages as Record<string, { version?: string }>;

function locked(name: string): string {
  const entry = packages[`node_modules/${name}`];
  if (!entry?.version) throw new Error(`${name} is not in package-lock.json`);
  return entry.version;
}

function atLeast(version: string, minimum: string): boolean {
  const a = version.split('.').map(Number);
  const b = minimum.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    if (a[i] !== b[i]) return a[i] > b[i];
  }
  return true;
}

test('R2 tinypool is gone or past the critical advisory (> 2.1.1)', () => {
  const entry = packages['node_modules/tinypool'];
  if (entry) expect(atLeast(locked('tinypool'), '2.1.2')).toBe(true);
});

test('R2 vitest and @vitest/mocker are past their advisories', () => {
  expect(atLeast(locked('vitest'), '4.1.11')).toBe(true);
  expect(atLeast(locked('@vitest/mocker'), '4.1.12')).toBe(true);
});

test('R2 esbuild (used by vite) is past its dev-server advisory (> 0.24.2)', () => {
  expect(atLeast(locked('esbuild'), '0.25.0')).toBe(true);
});
