import { describe, expect, it } from 'vitest';
import { BANK_VERSION } from '../data/blueprint';
import { QUESTIONS } from '../data/questions';
import type { Attempt } from '../types';
import { isCurrentAttempt, summarizeHistory } from './progress';

const sample = QUESTIONS.filter((q) => q.subject === 'english').slice(0, 2);

function attempt(id: string, bankVersion: string | undefined, selected: number): Attempt {
  return {
    id,
    bankVersion,
    mode: 'practice',
    subjects: ['english'],
    startedAt: '2026-12-01T10:00:00.000Z',
    finishedAt: '2026-12-01T10:10:00.000Z',
    durationSeconds: 600,
    questionIds: sample.map((q) => q.id),
    answers: sample.map((q) => ({ questionId: q.id, selected })),
  };
}

describe('saved sessions and the question bank version', () => {
  it('treats only sessions stamped with the current bank version as current', () => {
    expect(isCurrentAttempt(attempt('a', BANK_VERSION, 0))).toBe(true);
    expect(isCurrentAttempt(attempt('b', 'bank-older', 0))).toBe(false);
    expect(isCurrentAttempt(attempt('c', undefined, 0))).toBe(false);
  });

  it('leaves sessions from an earlier bank out of the progress summary', () => {
    const current = attempt('a', BANK_VERSION, 0);
    const older = attempt('b', undefined, 0);
    const summary = summarizeHistory([current, older]);
    expect(summary.attemptCount).toBe(1);
    expect(summary.questionsAnswered).toBe(sample.length);
  });
});
