// Week 12 - UI display only. Validation lives in validation.ts, the rules in availability.ts / booking.ts.
// Every value is rendered as a React text node (no innerHTML), so hostile input is shown as text.
import { useState } from 'react';
import { checkAvailability, BOOKINGS, ROOM_NAME } from './availability';
import type { AvailabilityOutput } from './availability';
import { fmt } from './validation';
import { explainAvailability, mockAdapter } from './explain';
import type { ExplainResult, Adapter } from './explain';

export default function App() {
  const [now, setNow] = useState('09:00');
  const [start, setStart] = useState('11:30');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [result, setResult] = useState<AvailabilityOutput | null>(null);

  const [explanation, setExplanation] = useState<ExplainResult | null>(null);
  const [explainError, setExplainError] = useState('');
  const [explaining, setExplaining] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);

  function clearStale() {
    setResult(null);
    setExplanation(null);
    setExplainError('');
  }

  function check() {
    setExplanation(null);
    setExplainError('');
    setResult(checkAvailability({ start, durationMinutes, roomBlocked, now, bookings: BOOKINGS }));
  }

  // Week 11 feature, kept: explains a decision that checkAvailability already made.
  async function explain() {
    setExplanation(null);
    setExplainError('');
    if (!result || result.reasonCode === 'invalid_time') {
      setExplainError('Check a valid request first.');
      return;
    }
    const [h, m] = start.split(':').map(Number);
    const end = fmt(h * 60 + m + Number(durationMinutes));
    const adapter: Adapter = simulateFailure
      ? () => Promise.reject(new Error('simulated API failure'))
      : mockAdapter;
    setExplaining(true);
    try {
      setExplanation(await explainAvailability(
        { roomLabel: ROOM_NAME, start, end, isAvailable: result.isAvailable, reasonCode: result.reasonCode },
        adapter,
      ));
    } finally {
      setExplaining(false);
    }
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <p className="room">{ROOM_NAME} <span className="muted">(fictional room)</span></p>

      <div className="row">
        <label>Current time
          <input type="time" value={now} onChange={e => { setNow(e.target.value); clearStale(); }} />
        </label>
        <label>Start
          <input type="time" value={start} onChange={e => { setStart(e.target.value); clearStale(); }} />
        </label>
        <label>Duration (minutes)
          <input type="text" inputMode="numeric" value={durationMinutes}
            onChange={e => { setDurationMinutes(e.target.value); clearStale(); }} />
        </label>
        <label className="inline">
          <input type="checkbox" checked={roomBlocked} onChange={e => { setRoomBlocked(e.target.checked); clearStale(); }} /> Room blocked
        </label>
      </div>
      <button onClick={check}>Check availability</button>

      {result && (
        <section className={`result-panel ${result.isAvailable ? 'available' : 'unavailable'}`} aria-live="polite">
          <p className="decision">{result.isAvailable ? 'Available' : 'Unavailable'}</p>
          <p className="message">{result.message}</p>
          <dl className="fields">
            <dt>isAvailable</dt><dd data-testid="isAvailable">{String(result.isAvailable)}</dd>
            <dt>reasonCode</dt><dd data-testid="reasonCode">{result.reasonCode}</dd>
          </dl>
        </section>
      )}

      <div className="explain-block">
        <button className="explain-btn" onClick={explain} disabled={explaining || !result}>
          {explaining ? 'Explaining…' : 'Explain availability'}
        </button>
        <label className="inline">
          <input type="checkbox" checked={simulateFailure} onChange={e => setSimulateFailure(e.target.checked)} /> Simulate API failure
        </label>
        {explainError && <p className="error">{explainError}</p>}
        {explanation && 'explanation' in explanation && (
          <div className={`explanation ${explanation.source}`}>
            <p className="explanation-text">{explanation.explanation}</p>
            <p className="explanation-label">
              Generated explanation ({explanation.source === 'fallback' ? 'fallback' : 'mock'}), not a booking decision
            </p>
          </div>
        )}
      </div>

      <h2>Existing bookings</h2>
      <ul data-testid="bookings">
        {BOOKINGS.map(b => <li key={b.id}>{b.id} {fmt(b.start)}–{fmt(b.end)}</li>)}
      </ul>
    </main>
  );
}
