import type { LessonDraft } from './types';
import { PHYSICS_PART_1 } from './physics-part1';
import { PHYSICS_PART_2 } from './physics-part2';
import { PHYSICS_PART_3 } from './physics-part3';

/** Physics lessons, in the order of the physics bank. */
export const PHYSICS_LESSONS: LessonDraft[] = [...PHYSICS_PART_1, ...PHYSICS_PART_2, ...PHYSICS_PART_3];
