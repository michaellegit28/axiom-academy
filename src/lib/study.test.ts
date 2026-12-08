import { describe, expect, it } from 'vitest';
import { QUESTIONS, mockOf } from '../data/questions';
import { BANK_VERSION, GEN_MOCK_COUNT } from '../data/blueprint';
import { SUBJECTS } from '../data/subjects';
import { createAttempt } from './attempts';
import {
  findTopic,
  latestCorrectness,
  listTopics,
  sessionSize,
  statusFor,
  studyTopics,
  topicPool,
  topicSlug,
} from './study';
import type { Attempt, Question, SubjectId } from '../types';

const SUBJECT_IDS = SUBJECTS.map((subject) => subject.id) as SubjectId[];

/** A saved attempt with the given answers, stamped at a fixed time so ordering is predictable. */
function attemptWith(questions: Question[], answers: Record<string, number | null>, finishedAt: string, bankVersion = BANK_VERSION): Attempt {
  return {
    ...createAttempt({
      mode: 'practice',
      subjects: [questions[0]?.subject ?? 'english'],
      questions,
      answers,
      startedAt: finishedAt,
      durationSeconds: 60,
    }),
    finishedAt,
    bankVersion,
  };
}

function topicQuestions(subject: SubjectId, topic: string): Question[] {
  return QUESTIONS.filter((question) => question.subject === subject && question.topic === topic);
}

/** A topic with questions in at least two Gen Mocks, so pooling across mocks is visible. */
function multiMockTopic(subject: SubjectId): string {
  const topic = listTopics(subject).find((entry) => entry.perMock.filter((n) => n > 0).length >= 2);
  if (!topic) throw new Error(`no multi-mock topic in ${subject}`);
  return topic.topic;
}

describe('topicSlug', () => {
  it('makes a lower-case, hyphenated, accent-free identifier', () => {
    expect(topicSlug('Periodicity')).toBe('periodicity');
    expect(topicSlug('Sets')).toBe('sets');
    expect(topicSlug('  Café & Crème!  ')).toBe('cafe-creme');
  });

  it('gives every topic in the bank a non-empty slug that is unique within its subject', () => {
    for (const subject of SUBJECT_IDS) {
      const topics = listTopics(subject);
      expect(topics.length).toBeGreaterThan(0);
      const slugs = topics.map((topic) => topic.slug);
      slugs.forEach((slug) => expect(slug).not.toBe(''));
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });
});

describe('listTopics', () => {
  it('counts every question in each subject exactly once', () => {
    for (const subject of SUBJECT_IDS) {
      const expected = QUESTIONS.filter((question) => question.subject === subject).length;
      const total = listTopics(subject).reduce((sum, topic) => sum + topic.total, 0);
      expect(total).toBe(expected);
    }
  });

  it('splits each topic across the Gen Mocks it appears in', () => {
    for (const topic of listTopics('chemistry')) {
      expect(topic.perMock).toHaveLength(GEN_MOCK_COUNT);
      expect(topic.perMock.reduce((sum, n) => sum + n, 0)).toBe(topic.total);
    }
  });

  it('is alphabetical and finds a topic by its slug', () => {
    const topics = listTopics('biology');
    const names = topics.map((topic) => topic.topic);
    expect([...names].sort((a, b) => a.localeCompare(b))).toEqual(names);

    const first = topics[0];
    expect(first).toBeDefined();
    expect(findTopic('biology', first!.slug)?.topic).toBe(first!.topic);
    expect(findTopic('biology', 'no-such-topic')).toBeUndefined();
  });

  it('keeps the merged chemistry topics under one name each', () => {
    const names = listTopics('chemistry').map((topic) => topic.topic);
    expect(names).toContain('Periodicity');
    expect(names).toContain('Salts');
    expect(names).not.toContain('Periodicity and structure');
    expect(names).not.toContain('Salt preparation');
  });

  it('keeps the Maths topic called Sets', () => {
    expect(listTopics('mathematics').map((topic) => topic.topic)).toContain('Sets');
  });
});

describe('latestCorrectness', () => {
  const question = topicQuestions('english', multiMockTopic('english'))[0];
  if (!question) throw new Error('expected an English question');
  const wrong = (question.answerIndex + 1) % 4;

  it('uses the most recent answer to each question', () => {
    const older = attemptWith([question], { [question.id]: wrong }, '2026-12-01T10:00:00.000Z');
    const newer = attemptWith([question], { [question.id]: question.answerIndex }, '2026-12-02T10:00:00.000Z');
    // Stored out of order on purpose: the newer attempt is listed first.
    expect(latestCorrectness([newer, older]).get(question.id)).toBe(true);
    expect(latestCorrectness([older, newer]).get(question.id)).toBe(true);
  });

  it('ignores questions that were never answered', () => {
    const skipped = attemptWith([question], { [question.id]: null }, '2026-12-01T10:00:00.000Z');
    expect(latestCorrectness([skipped]).has(question.id)).toBe(false);
  });

  it('ignores attempts made against an earlier bank version', () => {
    const stale = attemptWith([question], { [question.id]: question.answerIndex }, '2026-12-01T10:00:00.000Z', 'bank-2026-12-english-sets');
    expect(latestCorrectness([stale]).has(question.id)).toBe(false);
  });
});

describe('statusFor', () => {
  it('marks topics by their share of correct latest answers', () => {
    expect(statusFor(0, null)).toBe('new');
    expect(statusFor(5, 0)).toBe('needs-work');
    expect(statusFor(5, 59)).toBe('needs-work');
    expect(statusFor(5, 60)).toBe('building');
    expect(statusFor(5, 79)).toBe('building');
    expect(statusFor(5, 80)).toBe('strong');
    expect(statusFor(5, 100)).toBe('strong');
  });
});

describe('studyTopics', () => {
  const subject: SubjectId = 'english';
  const topic = multiMockTopic(subject);
  const questions = topicQuestions(subject, topic);

  it('reports a topic nobody has answered as not started', () => {
    const entry = studyTopics(subject, []).find((item) => item.topic === topic);
    expect(entry?.answered).toBe(0);
    expect(entry?.accuracy).toBeNull();
    expect(entry?.status).toBe('new');
    expect(entry?.questionIds).toHaveLength(questions.length);
  });

  it('marks a topic strong when every latest answer is right', () => {
    const answers = Object.fromEntries(questions.map((q) => [q.id, q.answerIndex]));
    const entry = studyTopics(subject, [attemptWith(questions, answers, '2026-12-01T10:00:00.000Z')]).find(
      (item) => item.topic === topic,
    );
    expect(entry?.accuracy).toBe(100);
    expect(entry?.status).toBe('strong');
    expect(entry?.missedIds).toEqual([]);
  });

  it('marks a topic as needing work and lists the missed questions when answers are wrong', () => {
    const answers = Object.fromEntries(questions.map((q) => [q.id, (q.answerIndex + 1) % 4]));
    const entry = studyTopics(subject, [attemptWith(questions, answers, '2026-12-01T10:00:00.000Z')]).find(
      (item) => item.topic === topic,
    );
    expect(entry?.status).toBe('needs-work');
    expect(entry?.missedIds).toEqual(questions.map((q) => q.id));
  });

  it('counts only answered questions towards accuracy', () => {
    const [first, second] = questions;
    if (!first || !second) throw new Error('expected two questions');
    const attempt = attemptWith(questions, { [first.id]: first.answerIndex, [second.id]: (second.answerIndex + 1) % 4 }, '2026-12-01T10:00:00.000Z');
    const entry = studyTopics(subject, [attempt]).find((item) => item.topic === topic);
    expect(entry?.answered).toBe(2);
    expect(entry?.correct).toBe(1);
    expect(entry?.accuracy).toBe(50);
    expect(entry?.status).toBe('needs-work');
  });
});

describe('topicPool', () => {
  const subject: SubjectId = 'english';
  const topic = multiMockTopic(subject);

  it('pools a topic from all of its Gen Mocks', () => {
    const pool = topicPool(subject, topic);
    const mocks = new Set(pool.map((question) => mockOf(question)));
    expect(mocks.size).toBeGreaterThanOrEqual(2);
    expect(pool.every((question) => question.subject === subject && question.topic === topic)).toBe(true);
  });

  it('narrows to the missed questions when asked', () => {
    const pool = topicPool(subject, topic);
    const missed = pool.slice(0, 2).map((question) => question.id);
    expect(topicPool(subject, topic, QUESTIONS, missed).map((question) => question.id)).toEqual(missed);
    expect(topicPool(subject, topic, QUESTIONS, [])).toEqual([]);
  });
});

describe('sessionSize', () => {
  it('clamps the requested count to what is available', () => {
    expect(sessionSize(10, 4)).toBe(4);
    expect(sessionSize(3, 10)).toBe(3);
    expect(sessionSize(3.9, 10)).toBe(3);
  });

  it('never goes below one or above zero questions', () => {
    expect(sessionSize(0, 10)).toBe(1);
    expect(sessionSize(-5, 10)).toBe(1);
    expect(sessionSize(Number.NaN, 10)).toBe(1);
    expect(sessionSize(10, 0)).toBe(0);
  });
});
