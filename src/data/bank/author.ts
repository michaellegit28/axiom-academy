import type { Difficulty, Diagram, Question, SubjectId } from '../../types';

/**
 * Compact row format used by the question files, so each question stays
 * readable on one screen:
 *
 *   [id, topic, difficulty, prompt, [A, B, C, D], answerIndex, explanation, extra?]
 *
 * `extra` is optional: { passage?: passageId, diagram?: Diagram }.
 */
export type Row = [
  id: string,
  topic: string,
  difficulty: Difficulty,
  prompt: string,
  options: [string, string, string, string],
  answerIndex: 0 | 1 | 2 | 3,
  explanation: string,
  extra?: { passage?: string; diagram?: Diagram },
];

export function build(subject: SubjectId, rows: Row[], mock?: number): Question[] {
  return rows.map(([id, topic, difficulty, prompt, options, answerIndex, explanation, extra]) => {
    const question: Question = {
      id,
      subject,
      topic,
      difficulty,
      source: 'original',
      reviewStatus: 'draft',
      prompt,
      options,
      answerIndex,
      explanation,
    };
    if (mock !== undefined) question.mock = mock;
    if (extra?.passage) question.passageId = extra.passage;
    if (extra?.diagram) question.diagram = extra.diagram;
    return question;
  });
}
