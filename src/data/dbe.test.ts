import { describe, expect, it } from 'vitest';
import { DBE_MATHEMATICS_QUESTIONS } from './bank/dbe-mathematics';
import { QUESTIONS } from './questions';

describe('DBE NSC Mathematics question set', () => {
  it('has at least 20 questions, all in Mathematics', () => {
    expect(DBE_MATHEMATICS_QUESTIONS.length).toBeGreaterThanOrEqual(20);
    for (const q of DBE_MATHEMATICS_QUESTIONS) {
      expect(q.subject, q.id).toBe('mathematics');
    }
  });

  it('keeps ids unique and separate from the JAMB bank', () => {
    const ids = DBE_MATHEMATICS_QUESTIONS.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    const jamb = new Set(QUESTIONS.map((q) => q.id));
    for (const id of ids) expect(jamb.has(id), id).toBe(false);
  });

  it('gives every question four distinct options and a valid answer', () => {
    for (const q of DBE_MATHEMATICS_QUESTIONS) {
      expect(q.options, q.id).toHaveLength(4);
      expect(new Set(q.options).size, `${q.id} duplicate options`).toBe(4);
      expect([0, 1, 2, 3], q.id).toContain(q.answerIndex);
      expect(q.prompt.trim(), q.id).not.toBe('');
      expect(q.explanation.trim(), q.id).not.toBe('');
      expect(q.topic.trim(), q.id).not.toBe('');
    }
  });

  it('is original, unreviewed and has no Gen Mock number', () => {
    for (const q of DBE_MATHEMATICS_QUESTIONS) {
      expect(q.source, q.id).toBe('original');
      expect(q.mock, q.id).toBeUndefined();
    }
  });

  it('spreads correct answers across A to D', () => {
    const counts = [0, 0, 0, 0];
    for (const q of DBE_MATHEMATICS_QUESTIONS) counts[q.answerIndex] = (counts[q.answerIndex] ?? 0) + 1;
    for (const count of counts) expect(count).toBeGreaterThanOrEqual(5);
  });
});
