import { describe, expect, it } from 'vitest';
import { BANK_VERSION, GEN_MOCK_COUNT, MOCK_BLUEPRINT } from '../data/blueprint';
import { QUESTIONS, mockQuestions } from '../data/questions';
import type { Attempt, Question, SubjectId } from '../types';
import { isCurrentAttempt, summarizeGenMocks, summarizeHistory } from './progress';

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

function genMockAttempt(id: string, bankVersion: string | undefined, questions: Question[], selected: number | null): Attempt {
  return {
    id,
    bankVersion,
    mode: 'practice',
    subjects: [questions[0]!.subject],
    startedAt: '2026-12-01T10:00:00.000Z',
    finishedAt: '2026-12-01T10:30:00.000Z',
    durationSeconds: 1800,
    questionIds: questions.map((q) => q.id),
    answers: questions.map((q) => ({ questionId: q.id, selected })),
  };
}

function progressFor(summary: ReturnType<typeof summarizeGenMocks>, subject: SubjectId) {
  const row = summary.find((item) => item.subject === subject);
  if (!row) throw new Error(`no row for ${subject}`);
  return row;
}

describe('Gen Mock progress checklist', () => {
  it('lists five Gen Mocks for every subject, each with its blueprint size', () => {
    const summary = summarizeGenMocks([], QUESTIONS);
    expect(summary).toHaveLength(5);
    for (const row of summary) {
      expect(row.mocks.map((mock) => mock.mock), row.subject).toEqual(
        Array.from({ length: GEN_MOCK_COUNT }, (_, index) => index + 1),
      );
      for (const mock of row.mocks) {
        expect(mock.total, `${row.subject} Gen Mock ${mock.mock}`).toBe(MOCK_BLUEPRINT[row.subject]);
        expect(mock.answered).toBe(0);
        expect(mock.done).toBe(false);
      }
    }
  });

  it('counts an answered question only against the Gen Mock it belongs to', () => {
    const physicsMock3 = mockQuestions('physics', 3, QUESTIONS);
    const attempt = genMockAttempt('a', BANK_VERSION, physicsMock3.slice(0, 10), 0);
    const physics = progressFor(summarizeGenMocks([attempt], QUESTIONS), 'physics');
    expect(physics.mocks[2]).toMatchObject({ mock: 3, answered: 10, total: MOCK_BLUEPRINT.physics, done: false });
    expect(physics.mocks[0]!.answered).toBe(0);
    expect(physics.mocks[4]!.answered).toBe(0);
  });

  it('marks a Gen Mock done once every one of its questions has been answered', () => {
    const chemistryMock5 = mockQuestions('chemistry', 5, QUESTIONS);
    const attempt = genMockAttempt('a', BANK_VERSION, chemistryMock5, 1);
    const chemistry = progressFor(summarizeGenMocks([attempt], QUESTIONS), 'chemistry');
    expect(chemistry.mocks[4]).toMatchObject({ answered: MOCK_BLUEPRINT.chemistry, done: true });
    expect(chemistry.mocks[3]!.done).toBe(false);
  });

  it('does not count unanswered questions', () => {
    const biologyMock2 = mockQuestions('biology', 2, QUESTIONS);
    const attempt = genMockAttempt('a', BANK_VERSION, biologyMock2, null);
    const biology = progressFor(summarizeGenMocks([attempt], QUESTIONS), 'biology');
    expect(biology.mocks[1]).toMatchObject({ answered: 0, done: false });
  });

  it('ignores sessions taken against an older bank version', () => {
    const mathsMock4 = mockQuestions('mathematics', 4, QUESTIONS);
    const older = genMockAttempt('a', 'bank-older', mathsMock4, 0);
    const mathematics = progressFor(summarizeGenMocks([older], QUESTIONS), 'mathematics');
    expect(mathematics.mocks[3]).toMatchObject({ answered: 0, done: false });
  });

  it('counts a question once even when several sessions answer it', () => {
    const englishMock1 = mockQuestions('english', 1, QUESTIONS).slice(0, 5);
    const first = genMockAttempt('a', BANK_VERSION, englishMock1, 0);
    const second = genMockAttempt('b', BANK_VERSION, englishMock1, 1);
    const english = progressFor(summarizeGenMocks([first, second], QUESTIONS), 'english');
    expect(english.mocks[0]!.answered).toBe(5);
  });
});
