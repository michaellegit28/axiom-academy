import type { LessonDraft } from './types';
import { CHEMISTRY_PART_1 } from './chemistry-part1';
import { CHEMISTRY_PART_2 } from './chemistry-part2';
import { CHEMISTRY_PART_3 } from './chemistry-part3';
import { CHEMISTRY_PART_4 } from './chemistry-part4';

/** Chemistry lessons, in alphabetical order by topic. */
export const CHEMISTRY_LESSONS: LessonDraft[] = [
  ...CHEMISTRY_PART_1,
  ...CHEMISTRY_PART_2,
  ...CHEMISTRY_PART_3,
  ...CHEMISTRY_PART_4,
];
