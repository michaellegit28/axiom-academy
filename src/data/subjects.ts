import type { Subject, SubjectId } from '../types';

/**
 * Subject catalogue. English is compulsory in UTME, so it is listed first and
 * flagged; the remaining subjects are electives a candidate can combine.
 */
export const SUBJECTS: readonly Subject[] = [
  {
    id: 'english',
    name: 'English Language',
    tagline: 'Comprehension, grammar, vocabulary and literary devices.',
    accent: 'sky',
    compulsory: true,
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    tagline: 'Algebra, number work, geometry and indices.',
    accent: 'emerald',
    compulsory: false,
  },
  {
    id: 'physics',
    name: 'Physics',
    tagline: 'Mechanics, electricity, and measurement.',
    accent: 'violet',
    compulsory: false,
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    tagline: 'Atomic structure, bonding, acids and bases.',
    accent: 'amber',
    compulsory: false,
  },
  {
    id: 'biology',
    name: 'Biology',
    tagline: 'Cells, plant and human systems, and genetics.',
    accent: 'rose',
    compulsory: false,
  },
];

const SUBJECT_INDEX = new Map<SubjectId, Subject>(SUBJECTS.map((s) => [s.id, s]));

export function getSubject(id: string): Subject | undefined {
  return SUBJECT_INDEX.get(id as SubjectId);
}
