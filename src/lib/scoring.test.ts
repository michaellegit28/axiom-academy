import { describe, expect, it } from 'vitest';
import { QUESTIONS } from '../data/questions';
import type { AnswerRecord, Question } from '../types';
import { buildMockPaper, formatDuration, scoreAnswers, shuffle, toPercent } from './scoring';

const q = (overrides: Partial<Question>): Question => ({
  id: 'q',
  subject: 'mathematics',
  topic: 'Algebra',
  difficulty: 'easy',
  source: 'sample',
  prompt: 'p',
  options: ['a', 'b', 'c', 'd'],
  answerIndex: 0,
  explanation: 'e',
  ...overrides,
});

describe('toPercent', () => {
  it('rounds to the nearest whole number', () => {
    expect(toPercent(1, 3)).toBe(33);
    expect(toPercent(2, 3)).toBe(67);
  });

  it('returns 0 when there is nothing to score', () => {
    expect(toPercent(0, 0)).toBe(0);
  });
});

describe('scoreAnswers', () => {
  const questions = [
    q({ id: 'a', subject: 'mathematics', topic: 'Algebra', answerIndex: 1 }),
    q({ id: 'b', subject: 'mathematics', topic: 'Algebra', answerIndex: 2 }),
    q({ id: 'c', subject: 'english', topic: 'Grammar', answerIndex: 0 }),
  ];

  it('counts correct answers and treats unanswered questions as wrong', () => {
    const answers: AnswerRecord[] = [
      { questionId: 'a', selected: 1 },
      { questionId: 'b', selected: 0 },
      // 'c' is absent entirely: unanswered
    ];
    const result = scoreAnswers(questions, answers);
    expect(result.correct).toBe(1);
    expect(result.total).toBe(3);
    expect(result.attempted).toBe(2);
    expect(result.percent).toBe(33);
  });

  it('treats an explicit null selection as skipped, not attempted', () => {
    const result = scoreAnswers(questions, [{ questionId: 'a', selected: null }]);
    expect(result.attempted).toBe(0);
    expect(result.correct).toBe(0);
  });

  it('breaks results down by subject and by topic, weakest topic first', () => {
    const answers: AnswerRecord[] = [
      { questionId: 'a', selected: 1 },
      { questionId: 'b', selected: 2 },
      { questionId: 'c', selected: 3 },
    ];
    const result = scoreAnswers(questions, answers);

    const maths = result.bySubject.find((s) => s.subject === 'mathematics');
    expect(maths).toMatchObject({ correct: 2, total: 2, percent: 100 });

    const english = result.bySubject.find((s) => s.subject === 'english');
    expect(english).toMatchObject({ correct: 0, total: 1, percent: 0 });

    expect(result.byTopic[0]).toMatchObject({ topic: 'Grammar', percent: 0 });
  });
});

describe('shuffle', () => {
  it('returns a permutation without mutating the input', () => {
    const input = [1, 2, 3, 4, 5];
    const out = shuffle(input, () => 0.5);
    expect([...out].sort()).toEqual(input);
    expect(input).toEqual([1, 2, 3, 4, 5]);
  });
});

describe('buildMockPaper', () => {
  it('only includes the requested subjects, grouped in order', () => {
    const paper = buildMockPaper(QUESTIONS, ['english', 'physics'], 40, () => 0.42);
    const subjects = paper.map((question) => question.subject);
    const firstPhysics = subjects.indexOf('physics');
    expect(subjects.slice(0, firstPhysics).every((s) => s === 'english')).toBe(true);
    expect(subjects.every((s) => s === 'english' || s === 'physics')).toBe(true);
  });

  it('caps the number of questions per subject', () => {
    const paper = buildMockPaper(QUESTIONS, ['english'], 2, () => 0.1);
    expect(paper).toHaveLength(2);
  });
});

describe('formatDuration', () => {
  it('formats minutes and hours', () => {
    expect(formatDuration(0)).toBe('0:00');
    expect(formatDuration(75)).toBe('1:15');
    expect(formatDuration(3725)).toBe('1:02:05');
  });

  it('clamps negative values to zero', () => {
    expect(formatDuration(-10)).toBe('0:00');
  });
});
