import type { Passage, Question, SubjectId } from '../types';
import { PASSAGES } from './bank/passages';
import { ENGLISH_QUESTIONS } from './bank/english';
import { ENGLISH_MOCK2_QUESTIONS } from './bank/english-mock2';
import { ENGLISH_MOCK3_QUESTIONS } from './bank/english-mock3';
import { ENGLISH_MOCK4_QUESTIONS } from './bank/english-mock4';
import { ENGLISH_MOCK5_QUESTIONS } from './bank/english-mock5';
import { MATHEMATICS_QUESTIONS } from './bank/mathematics';
import { MATHEMATICS_MOCK2_QUESTIONS } from './bank/mathematics-mock2';
import { MATHEMATICS_MOCK3_QUESTIONS } from './bank/mathematics-mock3';
import { MATHEMATICS_MOCK4_QUESTIONS } from './bank/mathematics-mock4';
import { MATHEMATICS_MOCK5_QUESTIONS } from './bank/mathematics-mock5';
import { PHYSICS_QUESTIONS } from './bank/physics';
import { PHYSICS_MOCK2_QUESTIONS } from './bank/physics-mock2';
import { PHYSICS_MOCK3_QUESTIONS } from './bank/physics-mock3';
import { PHYSICS_MOCK4_QUESTIONS } from './bank/physics-mock4';
import { PHYSICS_MOCK5_QUESTIONS } from './bank/physics-mock5';
import { CHEMISTRY_QUESTIONS } from './bank/chemistry';
import { CHEMISTRY_MOCK2_QUESTIONS } from './bank/chemistry-mock2';
import { CHEMISTRY_MOCK3_QUESTIONS } from './bank/chemistry-mock3';
import { CHEMISTRY_MOCK4_QUESTIONS } from './bank/chemistry-mock4';
import { CHEMISTRY_MOCK5_QUESTIONS } from './bank/chemistry-mock5';
import { BIOLOGY_QUESTIONS } from './bank/biology';
import { BIOLOGY_MOCK2_QUESTIONS } from './bank/biology-mock2';
import { BIOLOGY_MOCK3_QUESTIONS } from './bank/biology-mock3';
import { BIOLOGY_MOCK4_QUESTIONS } from './bank/biology-mock4';
import { BIOLOGY_MOCK5_QUESTIONS } from './bank/biology-mock5';

/**
 * The full question bank. Every question is original to Gen 300+ and is tagged
 * with its subject, topic, difficulty and review status.
 */
export const QUESTIONS: readonly Question[] = [
  ...ENGLISH_QUESTIONS,
  ...ENGLISH_MOCK2_QUESTIONS,
  ...ENGLISH_MOCK3_QUESTIONS,
  ...ENGLISH_MOCK4_QUESTIONS,
  ...ENGLISH_MOCK5_QUESTIONS,
  ...MATHEMATICS_QUESTIONS,
  ...MATHEMATICS_MOCK2_QUESTIONS,
  ...MATHEMATICS_MOCK3_QUESTIONS,
  ...MATHEMATICS_MOCK4_QUESTIONS,
  ...MATHEMATICS_MOCK5_QUESTIONS,
  ...PHYSICS_QUESTIONS,
  ...PHYSICS_MOCK2_QUESTIONS,
  ...PHYSICS_MOCK3_QUESTIONS,
  ...PHYSICS_MOCK4_QUESTIONS,
  ...PHYSICS_MOCK5_QUESTIONS,
  ...CHEMISTRY_QUESTIONS,
  ...CHEMISTRY_MOCK2_QUESTIONS,
  ...CHEMISTRY_MOCK3_QUESTIONS,
  ...CHEMISTRY_MOCK4_QUESTIONS,
  ...CHEMISTRY_MOCK5_QUESTIONS,
  ...BIOLOGY_QUESTIONS,
  ...BIOLOGY_MOCK2_QUESTIONS,
  ...BIOLOGY_MOCK3_QUESTIONS,
  ...BIOLOGY_MOCK4_QUESTIONS,
  ...BIOLOGY_MOCK5_QUESTIONS,
];

const PASSAGE_INDEX = new Map<string, Passage>(PASSAGES.map((p) => [p.id, p]));

/** Looks up a shared reading passage by id. */
export function getPassage(id: string | undefined): Passage | undefined {
  return id ? PASSAGE_INDEX.get(id) : undefined;
}

export function questionsFor(subject: SubjectId, bank: readonly Question[] = QUESTIONS): Question[] {
  return bank.filter((q) => q.subject === subject);
}

/** The Gen Mock a question belongs to. Untagged questions belong to Gen Mock 1. */
export function mockOf(question: Question): number {
  return question.mock ?? 1;
}

/** The questions of one subject's Gen Mock (1 to 5). */
export function mockQuestions(subject: SubjectId, mock: number, bank: readonly Question[] = QUESTIONS): Question[] {
  return bank.filter((q) => q.subject === subject && mockOf(q) === mock);
}
