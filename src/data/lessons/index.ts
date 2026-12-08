import type { LessonDraft } from './types';
import { ENGLISH_LESSONS } from './english';
import { MATHEMATICS_LESSONS } from './mathematics';
import { PHYSICS_LESSONS } from './physics';
import { CHEMISTRY_LESSONS } from './chemistry';
import { BIOLOGY_LESSONS } from './biology';

export type { LessonDraft } from './types';

/** All lessons, keyed by subject id. */
export const LESSONS_BY_SUBJECT: Record<string, LessonDraft[]> = {
  english: ENGLISH_LESSONS,
  mathematics: MATHEMATICS_LESSONS,
  physics: PHYSICS_LESSONS,
  chemistry: CHEMISTRY_LESSONS,
  biology: BIOLOGY_LESSONS,
};

/** The lesson for one topic in a subject, matched on the exact topic name. */
export function lessonFor(subject: string, topic: string): LessonDraft | undefined {
  return (LESSONS_BY_SUBJECT[subject] ?? []).find((lesson) => lesson.topic === topic);
}
