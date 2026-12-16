import type { DateStatus, EventKind, ExamBoard, ExamEvent } from '../data/examBoards';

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

/**
 * The window during which an event is relevant, or null when it has no exact date.
 * A deadline is open from the start of time until the end of its closing day.
 */
export function eventWindow(event: ExamEvent): { from: number; to: number } | null {
  if (!event.start) return null;
  if (event.kind === 'deadline') return { from: 0, to: endOfDay(event.start) };
  return { from: startOfDay(event.start), to: endOfDay(event.end ?? event.start) };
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
    if (kind === 'registration' || kind === 'deadline') return 'Closed';
    if (kind === 'exam' || kind === 'mock') return 'Finished';
    return 'Released';
  }
  if (kind === 'deadline') return 'Closes in';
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

/** The soonest unfinished date that is confirmed by an official source. Unverified dates are never featured. */
export function nextKeyDate(boards: readonly ExamBoard[], now: number): KeyDate | null {
  let best: KeyDate | null = null;
  for (const board of boards) {
    for (const event of board.events) {
      if (event.status !== 'official') continue;
      const countdown = countdownFor(event, now);
      if (!countdown || countdown.state === 'past') continue;
      if (!best || countdown.target < best.countdown.target) {
        best = { board, event, countdown };
      }
    }
  }
  return best;
}

export interface DateEntry {
  board: ExamBoard;
  event: ExamEvent;
  countdown: Countdown | null;
  status: DateStatus;
}

export interface DateGroups {
  /** Official dates open right now, soonest closing first. */
  live: DateEntry[];
  /** Official dates still to come, soonest first. */
  upcoming: DateEntry[];
  /** Dates not yet confirmed by an official source, earliest first. Undated entries come last. */
  unverified: DateEntry[];
}

/**
 * Splits every board's dates into the order students should read them:
 * confirmed and running now, confirmed and upcoming, then everything unverified.
 * Finished dates are left out, so the page stays focused on what matters.
 */
export function groupDates(boards: readonly ExamBoard[], now: number): DateGroups {
  const live: DateEntry[] = [];
  const upcoming: DateEntry[] = [];
  const unverified: DateEntry[] = [];

  for (const board of boards) {
    for (const event of board.events) {
      const countdown = countdownFor(event, now);
      if (countdown?.state === 'past') continue;
      const entry: DateEntry = { board, event, countdown, status: event.status };
      if (event.status !== 'official') {
        unverified.push(entry);
      } else if (countdown?.state === 'open') {
        live.push(entry);
      } else if (countdown?.state === 'upcoming') {
        upcoming.push(entry);
      } else if (!countdown) {
        // Official but with no exact date (for example "May–June 2027"). Show it with the upcoming dates.
        upcoming.push(entry);
      }
    }
  }

  const byTarget = (a: DateEntry, b: DateEntry) => (a.countdown?.target ?? Infinity) - (b.countdown?.target ?? Infinity);
  const byStart = (a: DateEntry, b: DateEntry) => {
    const sa = a.event.start ? startOfDay(a.event.start) : Infinity;
    const sb = b.event.start ? startOfDay(b.event.start) : Infinity;
    return sa - sb;
  };
  live.sort(byTarget);
  upcoming.sort(byTarget);
  unverified.sort(byStart);
  return { live, upcoming, unverified };
}
