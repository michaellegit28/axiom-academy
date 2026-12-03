import { useSyncExternalStore } from 'react';
import { readName, removeName, writeName } from './storage';

/**
 * The student's name, used to personalise greetings and results. It lives only
 * in this browser. A tiny external store keeps every component in sync when the
 * name changes, without prop drilling.
 */

const NAME_MAX_LENGTH = 40;
// Letters (any script), spaces, apostrophes, hyphens and full stops.
const NAME_PATTERN = /^\p{L}[\p{L} .'’-]*$/u;

export type NameValidation = { ok: true; name: string } | { ok: false; message: string };

/** Trims, collapses spaces and checks the name is usable as a greeting. */
export function validateName(input: string): NameValidation {
  const name = input.replace(/\s+/g, ' ').trim();
  if (name.length === 0) return { ok: false, message: 'Please enter your name.' };
  if (name.length > NAME_MAX_LENGTH) return { ok: false, message: `Keep it under ${NAME_MAX_LENGTH} characters.` };
  if (!NAME_PATTERN.test(name)) {
    return { ok: false, message: 'Use letters only (spaces, hyphens and apostrophes are fine).' };
  }
  return { ok: true, name };
}

/** The first word of a name, for friendly greetings such as "Good morning, Ada". */
export function firstName(name: string): string {
  return name.split(' ')[0] ?? name;
}

const listeners = new Set<() => void>();

function emit(): void {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Read straight from storage: a localStorage read is cheap, and this can never go stale.
function getSnapshot(): string | null {
  return readName();
}

/** Saves a validated name. Returns the validation result so forms can show errors. */
export function saveName(input: string): NameValidation {
  const result = validateName(input);
  if (result.ok) {
    writeName(result.name);
    emit();
  }
  return result;
}

export function forgetName(): void {
  removeName();
  emit();
}

/** Current student name, or null when nobody has entered one yet. */
export function useStudentName(): string | null {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}


/** "Good morning", "Good afternoon" or "Good evening", by the student's local time. */
export function timeGreeting(date: Date = new Date()): string {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}
