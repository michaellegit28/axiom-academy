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

export const MOCK_DURATION_MINUTES = 120;
export const MOCK_ELECTIVE_COUNT = 3;
export const COMPULSORY_SUBJECT: SubjectId = 'english';

/** Marks available per subject and in total on the JAMB scale. */
export const SUBJECT_MAX_SCORE = 100;
export const TOTAL_MAX_SCORE = 400;
