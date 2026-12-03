/** Shared domain types. Keep this file free of runtime code. */

export type SubjectId = 'english' | 'mathematics' | 'physics' | 'chemistry' | 'biology';

export type Difficulty = 'easy' | 'medium' | 'hard';

/**
 * Where a question came from. Only `sample` is used today; the product
 * shows this label so learners are never misled about content origin.
 */
export type QuestionSource = 'sample' | 'original' | 'past-question';

export interface Subject {
  id: SubjectId;
  name: string;
  tagline: string;
  /** Accent colour token name from styles/tokens.css, e.g. "emerald". */
  accent: 'emerald' | 'amber' | 'sky' | 'rose' | 'violet';
  compulsory: boolean;
}

export interface Question {
  id: string;
  subject: SubjectId;
  topic: string;
  difficulty: Difficulty;
  source: QuestionSource;
  prompt: string;
  /** Exactly four options, labelled A–D in the UI. */
  options: readonly [string, string, string, string];
  /** Zero-based index into `options`. */
  answerIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export type AttemptMode = 'practice' | 'mock';

/** One learner answer. `selected` is null when the question was skipped. */
export interface AnswerRecord {
  questionId: string;
  selected: number | null;
}

/** A completed session, persisted locally in the learner's browser. */
export interface Attempt {
  id: string;
  mode: AttemptMode;
  subjects: SubjectId[];
  startedAt: string;
  finishedAt: string;
  durationSeconds: number;
  questionIds: string[];
  answers: AnswerRecord[];
}
