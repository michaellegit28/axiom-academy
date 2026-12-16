import type { EventKind, ExamBoard, ExamEvent } from '../data/examBoards';

/** Nigeria time. Every date in the exam-board data is read in this zone. */
const WAT = '+01:00';
const DAY_MS = 86_400_000;
const HOUR_MS = 3_600_000;

/** Start of a day in Nigeria time, as epoch milliseconds. */
export function startOfDay(day: string): number {
  return Date.parse(`${day}T00:00:00${WAT}`);
}

/** End of a day in Nigeria time, as epoch milliseconds. Deadlines close at the end of their day. */
export function endOfDay(day: string): number {
  return Date.parse(`${day}T23:59:59.999${WAT}`);
}

export type CountdownState = 'upcoming' | 'open' | 'past';

export interface Countdown {
  state: CountdownState;
  /** Whole days and hours until the next change of state. */
  days: number;
  hours: number;
  /** Epoch milliseconds of the change of state. */
  target: number;
}

/** The window during which an event is relevant, or null when it has no exact date. */
export function eventWindow(event: ExamEvent): { from: number; to: number } | null {
  if (!event.start) return null;
  const from = startOfDay(event.start);
  // A registration deadline closes at the end of its day. Other events run to the end of their last day.
  const last = event.end ?? event.start;
  const to = endOfDay(last);
  return { from, to };
}

export function countdownFor(event: ExamEvent, now: number): Countdown | null {
  const window = eventWindow(event);
  if (!window) return null;
  let state: CountdownState;
  let target: number;
  if (now < window.from) {
    state = 'upcoming';
    target = window.from;
  } else if (now <= window.to) {
    state = 'open';
    target = window.to;
  } else {
    return { state: 'past', days: 0, hours: 0, target: window.to };
  }
  const remaining = Math.max(0, target - now);
  return {
    state,
    days: Math.floor(remaining / DAY_MS),
    hours: Math.floor((remaining % DAY_MS) / HOUR_MS),
    target,
  };
}

/** Plain-English label for a countdown, matched to the kind of event. */
export function countdownLabel(kind: EventKind, state: CountdownState): string {
  if (state === 'past') {
    if (kind === 'registration') return 'Closed';
    if (kind === 'exam' || kind === 'mock') return 'Finished';
    return 'Released';
  }
  if (kind === 'registration') return state === 'upcoming' ? 'Opens in' : 'Closes in';
  if (kind === 'exam' || kind === 'mock') return state === 'upcoming' ? 'Starts in' : 'Ends in';
  return 'Due in';
}

export function formatRemaining(countdown: Countdown): string {
  if (countdown.days === 0 && countdown.hours === 0) return 'less than an hour';
  const parts: string[] = [];
  if (countdown.days > 0) parts.push(`${countdown.days} day${countdown.days === 1 ? '' : 's'}`);
  if (countdown.hours > 0) parts.push(`${countdown.hours} hour${countdown.hours === 1 ? '' : 's'}`);
  return parts.join(' ');
}

export interface KeyDate {
  board: ExamBoard;
  event: ExamEvent;
  countdown: Countdown;
}

/** The soonest dated event that has not finished, across all boards. Pending dates are skipped. */
export function nextKeyDate(boards: readonly ExamBoard[], now: number): KeyDate | null {
  let best: KeyDate | null = null;
  for (const board of boards) {
    for (const event of board.events) {
      if (event.status === 'pending') continue;
      const countdown = countdownFor(event, now);
      if (!countdown || countdown.state === 'past') continue;
      if (!best || countdown.target < best.countdown.target) {
        best = { board, event, countdown };
      }
    }
  }
  return best;
}
