import type { Passage, Question, SubjectId } from '../types';
import { PASSAGES } from './bank/passages';
import { ENGLISH_QUESTIONS } from './bank/english';
import { MATHEMATICS_QUESTIONS } from './bank/mathematics';
import { PHYSICS_QUESTIONS } from './bank/physics';
import { CHEMISTRY_QUESTIONS } from './bank/chemistry';
import { BIOLOGY_QUESTIONS } from './bank/biology';

/**
 * The full question bank. Every question is original to Gen 300+ and is tagged
 * with its subject, topic, difficulty and review status.
 */
export const QUESTIONS: readonly Question[] = [
  ...ENGLISH_QUESTIONS,
  ...MATHEMATICS_QUESTIONS,
  ...PHYSICS_QUESTIONS,
  ...CHEMISTRY_QUESTIONS,
  ...BIOLOGY_QUESTIONS,
];

const PASSAGE_INDEX = new Map<string, Passage>(PASSAGES.map((p) => [p.id, p]));

/** Looks up a shared reading passage by id. */
export function getPassage(id: string | undefined): Passage | undefined {
  return id ? PASSAGE_INDEX.get(id) : undefined;
}

export function questionsFor(subject: SubjectId, bank: readonly Question[] = QUESTIONS): Question[] {
  return bank.filter((q) => q.subject === subject);
}
