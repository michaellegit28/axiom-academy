import type { SubjectId } from '../types';

/**
 * The full-length mock exam blueprint. These numbers are the product spec:
 * 180 questions in 120 minutes, with English compulsory and three electives.
 */
export const MOCK_BLUEPRINT: Readonly<Record<SubjectId, number>> = {
  english: 60,
  mathematics: 40,
  physics: 40,
  chemistry: 40,
  biology: 40,
};

/**
 * Version of the question bank. Bump it whenever questions are rebuilt, so that
 * sessions saved against an older bank are not scored or reviewed against the
 * new one. Question IDs are reused across rebuilds, so the ID alone is not enough.
 */
export const BANK_VERSION = 'bank-2026-12-gen-mocks';

export const MOCK_DURATION_MINUTES = 120;
export const MOCK_ELECTIVE_COUNT = 3;
export const COMPULSORY_SUBJECT: SubjectId = 'english';

/**
 * Every subject is published in five Gen Mocks. A Gen Mock is one full paper
 * for that subject: 60 questions for English, 40 for each elective.
 */
export const GEN_MOCK_COUNT = 5;

/** Marks available per subject and in total on the JAMB scale. */
export const SUBJECT_MAX_SCORE = 100;
export const TOTAL_MAX_SCORE = 400;
