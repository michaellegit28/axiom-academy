import type { Attempt, AnswerRecord, AttemptMode, SubjectId } from '../types';

/**
 * All learner data stays in this browser's localStorage. Keys are versioned so
 * a future schema change can migrate data instead of silently breaking it.
 * Every read is guarded: corrupt or unavailable storage degrades to an empty
 * state rather than crashing the page.
 */
const PREFIX = 'gen300.v1';
export const STORAGE_KEYS = {
  attempts: `${PREFIX}.attempts`,
  mockDraft: `${PREFIX}.mock-draft`,
  theme: `${PREFIX}.theme`,
  name: `${PREFIX}.name`,
  starfield: `${PREFIX}.starfield`,
} as const;

export type ThemePreference = 'light' | 'dark' | 'system';

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string): boolean {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function remove(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* storage unavailable — nothing to remove */
  }
}

function isAnswerRecord(value: unknown): value is AnswerRecord {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.questionId === 'string' && (v.selected === null || typeof v.selected === 'number');
}

function isAttempt(value: unknown): value is Attempt {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === 'string' &&
    (v.mode === 'practice' || v.mode === 'topic' || v.mode === 'mock') &&
    (v.topic === undefined || typeof v.topic === 'string') &&
    Array.isArray(v.subjects) &&
    typeof v.startedAt === 'string' &&
    typeof v.finishedAt === 'string' &&
    typeof v.durationSeconds === 'number' &&
    Array.isArray(v.questionIds) &&
    Array.isArray(v.answers) &&
    v.answers.every(isAnswerRecord)
  );
}

/** Returns all saved attempts, newest first. Invalid entries are dropped. */
export function loadAttempts(): Attempt[] {
  const raw = read(STORAGE_KEYS.attempts);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isAttempt).sort((a, b) => b.finishedAt.localeCompare(a.finishedAt));
  } catch {
    return [];
  }
}

export function getAttempt(id: string): Attempt | undefined {
  return loadAttempts().find((attempt) => attempt.id === id);
}

export function saveAttempt(attempt: Attempt): boolean {
  const existing = loadAttempts().filter((a) => a.id !== attempt.id);
  return write(STORAGE_KEYS.attempts, JSON.stringify([attempt, ...existing]));
}

export function clearAttempts(): void {
  remove(STORAGE_KEYS.attempts);
}

/** An in-progress mock exam, so a refresh does not lose the candidate's work. */
export interface MockDraft {
  subjects: SubjectId[];
  questionIds: string[];
  answers: Record<string, number | null>;
  flagged: string[];
  currentIndex: number;
  /** Epoch milliseconds when the exam must end. Used instead of a countdown so reloads stay accurate. */
  endsAt: number;
  startedAt: string;
  /** The Gen Mock (1 to 5) chosen for each subject on this paper. Missing subjects use Gen Mock 1. */
  mocks: Partial<Record<SubjectId, number>>;
}

export function loadMockDraft(): MockDraft | null {
  const raw = read(STORAGE_KEYS.mockDraft);
  if (!raw) return null;
  try {
    // Drafts saved before each subject had its own Gen Mock kept one English number under an older field name.
    const parsed = JSON.parse(raw) as Partial<MockDraft> & { englishSet?: number };
    if (
      !parsed ||
      !Array.isArray(parsed.questionIds) ||
      typeof parsed.endsAt !== 'number' ||
      typeof parsed.currentIndex !== 'number'
    ) {
      return null;
    }
    return {
      subjects: (parsed.subjects ?? []) as SubjectId[],
      questionIds: parsed.questionIds,
      answers: parsed.answers ?? {},
      flagged: parsed.flagged ?? [],
      currentIndex: parsed.currentIndex,
      endsAt: parsed.endsAt,
      startedAt: parsed.startedAt ?? new Date().toISOString(),
      mocks: parsed.mocks ?? (typeof parsed.englishSet === 'number' ? { english: parsed.englishSet } : {}),
    };
  } catch {
    return null;
  }
}

export function saveMockDraft(draft: MockDraft): void {
  write(STORAGE_KEYS.mockDraft, JSON.stringify(draft));
}

export function clearMockDraft(): void {
  remove(STORAGE_KEYS.mockDraft);
}

export function loadTheme(): ThemePreference {
  const raw = read(STORAGE_KEYS.theme);
  return raw === 'light' || raw === 'dark' ? raw : 'system';
}

export function saveTheme(theme: ThemePreference): void {
  if (theme === 'system') remove(STORAGE_KEYS.theme);
  else write(STORAGE_KEYS.theme, theme);
}

/** The student's name as typed, or null when none has been saved. */
/**
 * Whether the space particles are shown. When the learner has not chosen, the
 * fallback decides (off for people who ask the device for reduced motion).
 */
export function loadStarfield(fallback: boolean): boolean {
  const raw = read(STORAGE_KEYS.starfield);
  if (raw === 'on') return true;
  if (raw === 'off') return false;
  return fallback;
}

export function saveStarfield(on: boolean): void {
  write(STORAGE_KEYS.starfield, on ? 'on' : 'off');
}

export function readName(): string | null {
  const raw = read(STORAGE_KEYS.name);
  return raw && raw.trim().length > 0 ? raw : null;
}

export function writeName(name: string): void {
  write(STORAGE_KEYS.name, name);
}

export function removeName(): void {
  remove(STORAGE_KEYS.name);
}

/** Opaque, sortable-enough identifier for attempts. */
export function newId(prefix: AttemptMode | 'x'): string {
  const random = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${random}`;
}
