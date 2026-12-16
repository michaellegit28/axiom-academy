import { useCallback, useEffect, useState } from 'react';
import { loadStarfield, saveStarfield } from '../lib/storage';

const CHANGE_EVENT = 'gen300:starfield';

/** Whether the space particles are on. Every component using this stays in step. */
export function useStarfield() {
  const [enabled, setEnabled] = useState<boolean>(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    return loadStarfield(!reduced);
  });

  useEffect(() => {
    const sync = () => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      setEnabled(loadStarfield(!reduced));
    };
    window.addEventListener(CHANGE_EVENT, sync);
    return () => window.removeEventListener(CHANGE_EVENT, sync);
  }, []);

  const choose = useCallback((on: boolean) => {
    saveStarfield(on);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return { enabled, choose };
}
