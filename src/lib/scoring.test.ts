import { describe, expect, it } from 'vitest';
import { GEN_MOCK_COUNT, MOCK_BLUEPRINT, MOCK_ELECTIVE_COUNT, TOTAL_MAX_SCORE } from '../data/blueprint';
import { QUESTIONS, mockQuestions } from '../data/questions';
import type { AnswerRecord, Question, SubjectId } from '../types';
import {
  buildMockPaper,
  estimateSubjectScore,
  estimateTotal,
  formatDuration,
  scoreAnswers,
  shuffle,
  toPercent,
} from './scoring';

const q = (overrides: Partial<Question>): Question => ({
  id: 'q',
  subject: 'mathematics',
  topic: 'Algebra',
  difficulty: 'easy',
  source: 'original',
  reviewStatus: 'draft',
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
    q({ id: 'a', topic: 'Algebra', answerIndex: 1 }),
    q({ id: 'b', topic: 'Algebra', answerIndex: 2 }),
    q({ id: 'c', topic: 'Geometry', answerIndex: 3 }),
  ];

  it('counts correct answers and groups them by topic', () => {
    const answers: AnswerRecord[] = [
      { questionId: 'a', selected: 1 },
      { questionId: 'b', selected: 0 },
      { questionId: 'c', selected: 3 },
    ];
    const result = scoreAnswers(questions, answers);
    expect(result.correct).toBe(2);
    expect(result.total).toBe(3);
    expect(result.percent).toBe(67);
    expect(result.byTopic.find((t) => t.topic === 'Algebra')?.percent).toBe(50);
  });

  it('gives no marks for skipped questions and does not penalise them', () => {
    const result = scoreAnswers(questions, [{ questionId: 'a', selected: null }]);
    expect(result.correct).toBe(0);
    expect(result.attempted).toBe(0);
  });

  it('keeps the weakest topic first in byTopic', () => {
    const answers: AnswerRecord[] = [
      { questionId: 'a', selected: 1 },
      { questionId: 'b', selected: 2 },
      { questionId: 'c', selected: 0 },
    ];
    const result = scoreAnswers(questions, answers);
    expect(result.byTopic[0]?.topic).toBe('Geometry');
  });
});

describe('estimateSubjectScore (JAMB method)', () => {
  it('scales English by 100/60, so all 60 correct gives 100', () => {
    expect(estimateSubjectScore('english', 60)).toBeCloseTo(100);
    expect(estimateSubjectScore('english', 30)).toBeCloseTo(50);
  });

  it('scales other subjects by 100/40 (2.5 marks each), so all 40 correct gives 100', () => {
    expect(estimateSubjectScore('physics', 40)).toBeCloseTo(100);
    expect(estimateSubjectScore('physics', 10)).toBeCloseTo(25);
  });

  it('is clamped between 0 and 100', () => {
    expect(estimateSubjectScore('chemistry', 0)).toBe(0);
    expect(estimateSubjectScore('chemistry', 99)).toBe(100);
  });
});

describe('estimateTotal', () => {
  it('sums four subjects out of 400 as a whole number', () => {
    const subjects: { subject: SubjectId; correct: number }[] = [
      { subject: 'english', correct: 45 },
      { subject: 'mathematics', correct: 30 },
      { subject: 'physics', correct: 25 },
      { subject: 'biology', correct: 20 },
    ];
    // 75 + 75 + 62.5 + 50 = 262.5, which rounds to 263.
    expect(estimateTotal(subjects)).toBe(263);
  });

  it('never exceeds the JAMB maximum', () => {
    const perfect: { subject: SubjectId; correct: number }[] = (Object.keys(MOCK_BLUEPRINT) as SubjectId[]).map(
      (subject) => ({ subject, correct: MOCK_BLUEPRINT[subject] }),
    );
    expect(estimateTotal(perfect)).toBe(TOTAL_MAX_SCORE);
  });
});

describe('buildMockPaper', () => {
  it('builds the full blueprint: English 60 plus three electives of 40', () => {
    const paper = buildMockPaper(QUESTIONS, ['english', 'physics', 'chemistry', 'biology']);
    const count = (subject: SubjectId) => paper.filter((question) => question.subject === subject).length;
    expect(count('english')).toBe(MOCK_BLUEPRINT.english);
    expect(count('physics')).toBe(40);
    expect(count('chemistry')).toBe(40);
    expect(count('biology')).toBe(40);
    expect(paper.length).toBe(60 + 40 * MOCK_ELECTIVE_COUNT);
  });

  it('uses only the chosen English Gen Mock, with all 60 of its questions', () => {
    for (let mock = 1; mock <= GEN_MOCK_COUNT; mock++) {
      const paper = buildMockPaper(QUESTIONS, ['english', 'physics'], () => 0.5, { english: mock });
      const english = paper.filter((question) => question.subject === 'english');
      expect(english, `Gen Mock ${mock}`).toHaveLength(MOCK_BLUEPRINT.english);
      expect(english.every((question) => (question.mock ?? 1) === mock), `Gen Mock ${mock}`).toBe(true);
    }
  });

  it('chooses each elective Gen Mock independently of English', () => {
    const paper = buildMockPaper(QUESTIONS, ['english', 'physics', 'chemistry'], () => 0.5, {
      english: 2,
      physics: 4,
      chemistry: 5,
    });
    const pick = (subject: SubjectId) => paper.filter((question) => question.subject === subject);
    expect(pick('english').every((question) => (question.mock ?? 1) === 2)).toBe(true);
    expect(pick('physics')).toHaveLength(MOCK_BLUEPRINT.physics);
    expect(pick('physics').every((question) => (question.mock ?? 1) === 4)).toBe(true);
    expect(pick('chemistry').every((question) => (question.mock ?? 1) === 5)).toBe(true);
  });

  it('defaults every subject to Gen Mock 1 when no mocks are given', () => {
    const paper = buildMockPaper(QUESTIONS, ['english', 'mathematics'], () => 0.5);
    expect(paper.every((question) => (question.mock ?? 1) === 1)).toBe(true);
  });

  it('keeps English in bank order so reading passages stay together', () => {
    const english = mockQuestions('english', 2).map((question) => question.id);
    const paper = buildMockPaper(QUESTIONS, ['english'], () => 0.42, { english: 2 });
    expect(paper.map((question) => question.id)).toEqual(english);
  });
});

describe('shuffle', () => {
  it('returns a permutation of the same items', () => {
    const items = [1, 2, 3, 4, 5];
    const result = shuffle(items, () => 0.3);
    expect([...result].sort()).toEqual(items);
  });
});

describe('formatDuration', () => {
  it('formats minutes and seconds', () => {
    expect(formatDuration(0)).toBe('0:00');
    expect(formatDuration(75)).toBe('1:15');
    expect(formatDuration(3725)).toBe('1:02:05');
  });

  it('clamps negative values to zero', () => {
    expect(formatDuration(-10)).toBe('0:00');
  });
});
