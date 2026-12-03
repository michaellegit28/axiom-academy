import { useEffect, useRef } from 'react';

export interface ShortcutHandlers {
  /** Called with a zero-based option index for keys 1–4 or A–D. */
  onSelect?: (index: number) => void;
  onNext?: () => void;
  onPrevious?: () => void;
  onFlag?: () => void;
}

const LETTER_TO_INDEX: Record<string, number> = { a: 0, b: 1, c: 2, d: 3 };
const DIGIT_TO_INDEX: Record<string, number> = { '1': 0, '2': 1, '3': 2, '4': 3 };

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
}

/**
 * Keyboard support for question screens: 1–4 or A–D pick an option, arrow keys
 * move between questions, and F toggles a flag. Ignored while typing or when a
 * modifier key is held so browser and screen-reader shortcuts keep working.
 */
export function useKeyboardShortcuts(handlers: ShortcutHandlers, enabled = true): void {
  const ref = useRef(handlers);
  ref.current = handlers;

  useEffect(() => {
    if (!enabled) return undefined;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || isTypingTarget(event.target)) return;
      const key = event.key.toLowerCase();
      const current = ref.current;

      const optionIndex = DIGIT_TO_INDEX[key] ?? LETTER_TO_INDEX[key];
      if (optionIndex !== undefined && current.onSelect) {
        event.preventDefault();
        current.onSelect(optionIndex);
      } else if (event.key === 'ArrowRight' && current.onNext) {
        event.preventDefault();
        current.onNext();
      } else if (event.key === 'ArrowLeft' && current.onPrevious) {
        event.preventDefault();
        current.onPrevious();
      } else if (key === 'f' && current.onFlag) {
        event.preventDefault();
        current.onFlag();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enabled]);
}
