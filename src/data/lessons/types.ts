/**
 * A textbook lesson as written by the teacher. Worked examples are not stored here:
 * they are chosen from the question bank, so each one shows the full working the
 * bank already contains.
 */
export interface LessonDraft {
  /** Must match the topic name used in the question bank exactly. */
  topic: string;
  /** One sentence shown in contents lists. */
  summary: string;
  /** The idea in plain words, before any terms or symbols. */
  intuition: string;
  /** The explanation, in paragraphs, built up from the simplest case. */
  concepts: string[];
  /** Rules, formulae and definitions to remember. */
  facts: string[];
  /** How to tackle a typical problem on this topic, step by step. */
  method: string[];
  /** Mistakes students commonly make on this topic. */
  pitfalls: string[];
}
