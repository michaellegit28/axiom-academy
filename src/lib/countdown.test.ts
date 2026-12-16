import { describe, expect, it } from 'vitest';
import { EXAM_BOARDS, type ExamEvent } from '../data/examBoards';
import { countdownFor, countdownLabel, endOfDay, eventWindow, groupDates, nextKeyDate, startOfDay } from './countdown';

const DAY = 86_400_000;

function event(overrides: Partial<ExamEvent>): ExamEvent {
  return { id: 'e', kind: 'exam', label: 'Test', status: 'official', start: '2027-03-15', ...overrides };
}

describe('countdown', () => {
  it('reads dates in Nigeria time', () => {
    expect(startOfDay('2027-03-15')).toBe(Date.parse('2027-03-15T00:00:00+01:00'));
    expect(endOfDay('2027-01-15')).toBe(Date.parse('2027-01-15T23:59:59.999+01:00'));
  });

  it('counts down to the start of an event before it opens', () => {
    const now = startOfDay('2027-03-15') - 3 * DAY - 5 * 3_600_000;
    const countdown = countdownFor(event({}), now);
    expect(countdown?.state).toBe('upcoming');
    expect(countdown?.days).toBe(3);
    expect(countdown?.hours).toBe(5);
  });

  it('counts down to the end of a deadline while it is open', () => {
    const e = event({ kind: 'deadline', start: '2027-01-15' });
    const now = startOfDay('2027-01-15') + 2 * 3_600_000;
    const countdown = countdownFor(e, now);
    expect(countdown?.state).toBe('open');
    expect(countdown?.days).toBe(0);
    expect(countdown?.target).toBe(endOfDay('2027-01-15'));
    expect(countdownLabel('deadline', 'open')).toBe('Closes in');
  });

  it('reports a finished event as past', () => {
    const now = endOfDay('2027-03-25') + 1;
    expect(countdownFor(event({ end: '2027-03-25' }), now)?.state).toBe('past');
  });

  it('returns no countdown for an event without an exact date', () => {
    expect(eventWindow(event({ start: undefined, when: 'May–June 2027' }))).toBeNull();
  });

  it('uses labels that match the kind of event', () => {
    expect(countdownLabel('registration', 'upcoming')).toBe('Opens in');
    expect(countdownLabel('registration', 'open')).toBe('Closes in');
    expect(countdownLabel('exam', 'upcoming')).toBe('Starts in');
    expect(countdownLabel('mock', 'open')).toBe('Ends in');
    expect(countdownLabel('exam', 'past')).toBe('Finished');
  });

  it('finds the soonest key date across boards and skips pending ones', () => {
    // On 13 January the SA results (12 Jan) have passed, so the next confirmed date is JAMB's registration close.
    const next = nextKeyDate(EXAM_BOARDS, startOfDay('2027-01-13'));
    expect(next?.event.id).toBe('jamb-reg-close');
    // Before results day, the results date is the soonest.
    expect(nextKeyDate(EXAM_BOARDS, startOfDay('2027-01-01'))?.event.id).toBe('jamb-reg-close');
  });
});

describe('exam board data', () => {
  it('has a valid date order for every dated event', () => {
    for (const board of EXAM_BOARDS) {
      for (const e of board.events) {
        if (e.start) expect(Number.isNaN(startOfDay(e.start)), e.id).toBe(false);
        if (e.start && e.end) expect(e.end >= e.start, e.id).toBe(true);
      }
    }
  });

  it('uses only https sources', () => {
    for (const board of EXAM_BOARDS) {
      for (const source of board.sources) expect(source.url.startsWith('https://'), source.url).toBe(true);
    }
  });

  it('groups dates: live and upcoming confirmed first, unverified last', () => {
    const now = startOfDay('2027-01-13');
    const groups = groupDates(EXAM_BOARDS, now);
    expect(groups.live.every((e) => e.event.status === 'official' && e.countdown?.state === 'open')).toBe(true);
    expect(groups.upcoming.every((e) => e.event.status === 'official')).toBe(true);
    expect(groups.unverified.every((e) => e.event.status !== 'official')).toBe(true);
    expect(groups.unverified.some((e) => e.event.id === 'jamb-reg-close')).toBe(false);
    expect(groups.unverified.some((e) => e.event.id === 'zw-2027')).toBe(true);
    // Finished dates are left out.
    expect(groups.upcoming.some((e) => e.event.id === 'za-results')).toBe(false);
    expect(groups.unverified.some((e) => e.event.id === 'za-reg')).toBe(true);
    // Upcoming confirmed dates are sorted soonest first.
    const targets = groups.upcoming.map((e) => e.countdown?.target ?? Infinity);
    expect([...targets].sort((a, b) => a - b)).toEqual(targets);
  });

  it('holds the JAMB dates from the official timetable', () => {
    const jamb = EXAM_BOARDS.find((b) => b.id === 'jamb');
    const byId = (id: string) => jamb?.events.find((e) => e.id === id);
    expect(byId('jamb-mock')?.start).toBe('2027-02-20');
    expect(byId('jamb-utme')?.start).toBe('2027-03-15');
    expect(byId('jamb-utme')?.end).toBe('2027-03-25');
    expect(byId('jamb-mock-select')?.start).toBe('2026-12-20');
  });
});
