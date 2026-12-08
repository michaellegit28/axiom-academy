import { BANK_VERSION, GEN_MOCK_COUNT } from '../data/blueprint';
import { QUESTIONS, mockOf } from '../data/questions';
import { SUBJECTS } from '../data/subjects';
import type { Attempt, Question, SubjectId } from '../types';
import { estimateTotal, scoreAnswers, type ScoreSummary, type TopicScore } from './scoring';

/** Resolves stored question IDs against the bank. Unknown IDs are dropped. */
export function findQuestions(ids: readonly string[], bank: readonly Question[] = QUESTIONS): Question[] {
  const byId = new Map(bank.map((q) => [q.id, q]));
  return ids.map((id) => byId.get(id)).filter((q): q is Question => q !== undefined);
}

export interface AttemptScore {
  result: ScoreSummary;
  /** Estimated JAMB total out of 400. Only mock exams have one. */
  jambEstimate: number | null;
  /** Questions from this attempt that are no longer in the bank. */
  missing: number;
}

/** Scores one saved attempt, including the JAMB estimate for mock exams. */
export function scoreAttempt(attempt: Attempt, bank: readonly Question[] = QUESTIONS): AttemptScore {
  const questions = findQuestions(attempt.questionIds, bank);
  const result = scoreAnswers(questions, attempt.answers);
  const jambEstimate =
    attempt.mode === 'mock'
      ? estimateTotal(result.bySubject.map((s) => ({ subject: s.subject, correct: s.correct })))
      : null;
  return { result, jambEstimate, missing: attempt.questionIds.length - questions.length };
}

export interface GenMockProgress {
  mock: number;
  answered: number;
  total: number;
  /** True once every question in this Gen Mock has been answered in a saved session. */
  done: boolean;
}

export interface SubjectGenMockProgress {
  subject: SubjectId;
  name: string;
  mocks: GenMockProgress[];
}

/**
 * Checklist of Gen Mocks for each subject. A question counts as covered once a
 * saved session of the current bank has answered it, so sessions combine. A
 * Gen Mock is ticked when all of its questions are covered.
 */
export function summarizeGenMocks(
  allAttempts: readonly Attempt[],
  bank: readonly Question[] = QUESTIONS,
): SubjectGenMockProgress[] {
  const answeredIds = new Set<string>();
  for (const attempt of allAttempts.filter(isCurrentAttempt)) {
    for (const answer of attempt.answers) {
      if (answer.selected !== null) answeredIds.add(answer.questionId);
    }
  }

  return SUBJECTS.map((subject) => ({
    subject: subject.id,
    name: subject.name,
    mocks: Array.from({ length: GEN_MOCK_COUNT }, (_, index) => {
      const mock = index + 1;
      const questions = bank.filter((q) => q.subject === subject.id && mockOf(q) === mock);
      const answered = questions.filter((q) => answeredIds.has(q.id)).length;
      return {
        mock,
        answered,
        total: questions.length,
        done: questions.length > 0 && answered === questions.length,
      };
    }),
  }));
}

export interface HistorySummary {
  attemptCount: number;
  averagePercent: number;
  bestPercent: number;
  questionsAnswered: number;
  totalSeconds: number;
  /** Topic performance pooled across every attempt, weakest first. */
  topics: TopicScore[];
}

/** True when a saved session was taken against the current question bank. */
export function isCurrentAttempt(attempt: Attempt): boolean {
  return attempt.bankVersion === BANK_VERSION;
}

/**
 * Aggregates the saved attempts from the current question bank into the figures
 * shown on the Progress screen. Earlier sessions are kept in storage but skipped here.
 */
export function summarizeHistory(allAttempts: readonly Attempt[], bank: readonly Question[] = QUESTIONS): HistorySummary {
  const attempts = allAttempts.filter(isCurrentAttempt);
  const pooled = new Map<string, TopicScore>();
  let questionsAnswered = 0;
  let totalSeconds = 0;
  const percents: number[] = [];

  for (const attempt of attempts) {
    const { result } = scoreAttempt(attempt, bank);
    percents.push(result.percent);
    questionsAnswered += result.attempted;
    totalSeconds += attempt.durationSeconds;

    for (const topic of result.byTopic) {
      const key = `${topic.subject}::${topic.topic}`;
      const entry = pooled.get(key) ?? { ...topic, correct: 0, total: 0, percent: 0 };
      entry.correct += topic.correct;
      entry.total += topic.total;
      pooled.set(key, entry);
    }
  }

  const topics = [...pooled.values()]
    .map((entry) => ({ ...entry, percent: entry.total ? Math.round((entry.correct / entry.total) * 100) : 0 }))
    .sort((a, b) => a.percent - b.percent || a.topic.localeCompare(b.topic));

  const average = percents.length ? Math.round(percents.reduce((sum, p) => sum + p, 0) / percents.length) : 0;

  return {
    attemptCount: attempts.length,
    averagePercent: average,
    bestPercent: percents.length ? Math.max(...percents) : 0,
    questionsAnswered,
    totalSeconds,
    topics,
  };
}
