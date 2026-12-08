import type { LessonDraft } from './types';
import { BIOLOGY_PART_1 } from './biology-part1';
import { BIOLOGY_PART_2 } from './biology-part2';
import { BIOLOGY_PART_3 } from './biology-part3';

/** Biology lessons, in alphabetical order by topic. */
export const BIOLOGY_LESSONS: LessonDraft[] = [...BIOLOGY_PART_1, ...BIOLOGY_PART_2, ...BIOLOGY_PART_3];
