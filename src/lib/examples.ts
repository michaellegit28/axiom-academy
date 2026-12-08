import { QUESTIONS } from '../data/questions';
import type { Question, SubjectId } from '../types';

/** How many worked examples a lesson shows. Two is enough to model the method without padding the page. */
export const WORKED_EXAMPLE_COUNT = 2;

/**
 * Picks the questions a lesson walks through. Questions that stand alone are
 * preferred to ones that depend on a passage or a diagram, and questions with a
 * full written working are preferred to bare answers. Ties keep bank order, so
 * the same topic always shows the same examples.
 */
export function workedExamples(
  subject: SubjectId,
  topic: string,
  bank: readonly Question[] = QUESTIONS,
  count: number = WORKED_EXAMPLE_COUNT,
): Question[] {
  const pool = bank.filter((question) => question.subject === subject && question.topic === topic);
  const score = (question: Question): number =>
    (question.passageId ? 0 : 2) + (question.diagram ? 0 : 1) + (question.explanation.length >= 60 ? 2 : 0);

  return [...pool]
    .map((question, index) => ({ question, index, score: score(question) }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, Math.max(0, count))
    .map((entry) => entry.question);
}
