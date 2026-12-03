import { QUESTIONS } from '../data/questions';
import type { Attempt, Question } from '../types';
import { scoreAnswers, type TopicScore } from './scoring';

/** Resolves stored question IDs against the bank. Unknown IDs are dropped. */
export function findQuestions(ids: readonly string[], bank: readonly Question[] = QUESTIONS): Question[] {
  const byId = new Map(bank.map((q) => [q.id, q]));
  return ids.map((id) => byId.get(id)).filter((q): q is Question => q !== undefined);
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

/** Aggregates all saved attempts into the figures shown on the Progress screen. */
export function summarizeHistory(attempts: readonly Attempt[], bank: readonly Question[] = QUESTIONS): HistorySummary {
  const pooled = new Map<string, TopicScore>();
  let questionsAnswered = 0;
  let totalSeconds = 0;
  const percents: number[] = [];

  for (const attempt of attempts) {
    const questions = findQuestions(attempt.questionIds, bank);
    const result = scoreAnswers(questions, attempt.answers);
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
