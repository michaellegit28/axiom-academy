import type { Attempt, AttemptMode, Question, SubjectId } from '../types';
import { BANK_VERSION } from '../data/blueprint';
import { newId } from './storage';

interface CreateAttemptInput {
  mode: AttemptMode;
  subjects: SubjectId[];
  questions: readonly Question[];
  /** Selected option index keyed by question id. Missing keys mean unanswered. */
  answers: Readonly<Record<string, number | null | undefined>>;
  startedAt: string;
  durationSeconds: number;
}

/**
 * Freezes a finished session into an immutable record. Every question in the
 * session gets an entry, so skipped items are visible in the review later.
 */
export function createAttempt({
  mode,
  subjects,
  questions,
  answers,
  startedAt,
  durationSeconds,
}: CreateAttemptInput): Attempt {
  return {
    id: newId(mode),
    bankVersion: BANK_VERSION,
    mode,
    subjects: [...new Set(subjects)],
    startedAt,
    finishedAt: new Date().toISOString(),
    durationSeconds: Math.max(0, Math.round(durationSeconds)),
    questionIds: questions.map((q) => q.id),
    answers: questions.map((q) => ({ questionId: q.id, selected: answers[q.id] ?? null })),
  };
}
