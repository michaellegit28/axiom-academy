import { GEN_MOCK_COUNT } from '../data/blueprint';
import { QUESTIONS, mockOf } from '../data/questions';
import type { Attempt, Question, SubjectId } from '../types';
import { isCurrentAttempt } from './progress';

/**
 * Topic study: lets a student work through one real topic at a time, pooling its
 * questions from all five Gen Mocks, and tracks mastery from their latest answers.
 */

/** Below this share of correct latest answers a topic is flagged for more work. */
export const NEEDS_WORK_BELOW = 60;
/** From this share of correct latest answers upwards a topic counts as strong. */
export const STRONG_FROM = 80;

export type TopicStatus = 'new' | 'needs-work' | 'building' | 'strong';

export const STATUS_LABEL: Record<TopicStatus, string> = {
  new: 'Not started',
  'needs-work': 'Needs work',
  building: 'Building',
  strong: 'Strong',
};

export interface TopicSummary {
  subject: SubjectId;
  topic: string;
  /** URL-safe identifier, unique within a subject. */
  slug: string;
  /** Questions across all Gen Mocks. */
  total: number;
  /** Questions per Gen Mock; index 0 is Gen Mock 1. */
  perMock: number[];
}

export interface TopicStudy extends TopicSummary {
  questionIds: string[];
  /** Questions with a saved answer, counting each question once. */
  answered: number;
  /** Of those answered, how many the latest answer got right. */
  correct: number;
  /** Percent correct from latest answers, or null when nothing is answered. */
  accuracy: number | null;
  /** Question ids whose latest answer was wrong, in bank order. */
  missedIds: string[];
  status: TopicStatus;
}

/** Lower-case, accent-free, hyphenated form of a topic name, for use in a URL. */
export function topicSlug(topic: string): string {
  return topic
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Every topic in a subject, alphabetical, with its question counts. */
export function listTopics(subject: SubjectId, bank: readonly Question[] = QUESTIONS): TopicSummary[] {
  const byTopic = new Map<string, TopicSummary>();
  for (const question of bank) {
    if (question.subject !== subject) continue;
    let entry = byTopic.get(question.topic);
    if (!entry) {
      entry = {
        subject,
        topic: question.topic,
        slug: topicSlug(question.topic),
        total: 0,
        perMock: Array.from({ length: GEN_MOCK_COUNT }, () => 0),
      };
      byTopic.set(question.topic, entry);
    }
    entry.total += 1;
    const slot = mockOf(question) - 1;
    if (slot >= 0 && slot < GEN_MOCK_COUNT) entry.perMock[slot] = (entry.perMock[slot] ?? 0) + 1;
  }
  return [...byTopic.values()].sort((a, b) => a.topic.localeCompare(b.topic));
}

/** Finds one topic in a subject by its URL slug. */
export function findTopic(subject: SubjectId, slug: string, bank: readonly Question[] = QUESTIONS): TopicSummary | undefined {
  return listTopics(subject, bank).find((entry) => entry.slug === slug);
}

/**
 * The correctness of each question's most recent answer, taken from the saved
 * attempts that were made against the current bank. Questions never answered
 * are absent from the map.
 */
export function latestCorrectness(attempts: readonly Attempt[], bank: readonly Question[] = QUESTIONS): Map<string, boolean> {
  const byId = new Map(bank.map((question) => [question.id, question]));
  const ordered = attempts.filter(isCurrentAttempt).sort((a, b) => a.finishedAt.localeCompare(b.finishedAt));

  const latest = new Map<string, boolean>();
  for (const attempt of ordered) {
    for (const answer of attempt.answers) {
      if (answer.selected === null) continue;
      const question = byId.get(answer.questionId);
      if (!question) continue;
      latest.set(answer.questionId, answer.selected === question.answerIndex);
    }
  }
  return latest;
}

/** Works out a topic's status from the share of its answered questions that are right now. */
export function statusFor(answered: number, accuracy: number | null): TopicStatus {
  if (answered === 0 || accuracy === null) return 'new';
  if (accuracy < NEEDS_WORK_BELOW) return 'needs-work';
  if (accuracy < STRONG_FROM) return 'building';
  return 'strong';
}

/** Every topic in a subject with the student's mastery figures attached. */
export function studyTopics(
  subject: SubjectId,
  attempts: readonly Attempt[],
  bank: readonly Question[] = QUESTIONS,
): TopicStudy[] {
  const correctness = latestCorrectness(attempts, bank);
  const questionsBySubject = bank.filter((question) => question.subject === subject);

  return listTopics(subject, bank).map((summary) => {
    const questions = questionsBySubject.filter((question) => question.topic === summary.topic);
    let answered = 0;
    let correct = 0;
    const missedIds: string[] = [];
    for (const question of questions) {
      const result = correctness.get(question.id);
      if (result === undefined) continue;
      answered += 1;
      if (result) correct += 1;
      else missedIds.push(question.id);
    }
    const accuracy = answered === 0 ? null : Math.round((correct / answered) * 100);
    return {
      ...summary,
      questionIds: questions.map((question) => question.id),
      answered,
      correct,
      accuracy,
      missedIds,
      status: statusFor(answered, accuracy),
    };
  });
}

export type StudyMode = 'learn' | 'test';

/** Questions a topic session draws from: the whole topic, or only the ones the student has missed. */
export function topicPool(
  subject: SubjectId,
  topic: string,
  bank: readonly Question[] = QUESTIONS,
  missedOnly: readonly string[] | null = null,
): Question[] {
  const missed = missedOnly ? new Set(missedOnly) : null;
  return bank.filter(
    (question) =>
      question.subject === subject &&
      question.topic === topic &&
      (missed === null || missed.has(question.id)),
  );
}

/**
 * Turns the learner's typed or chosen count into a usable session size.
 * Clamped to the number of questions available; zero when there are none.
 */
export function sessionSize(requested: number, available: number): number {
  if (available <= 0) return 0;
  if (!Number.isFinite(requested)) return 1;
  return Math.min(available, Math.max(1, Math.floor(requested)));
}
