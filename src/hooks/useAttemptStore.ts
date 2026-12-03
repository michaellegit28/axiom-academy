import { useCallback, useState } from 'react';
import { loadAttempts, saveAttempt } from '../lib/storage';
import type { Attempt } from '../types';

/** Reads saved attempts once on mount and exposes a safe way to add one. */
export function useAttempts() {
  const [attempts, setAttempts] = useState<Attempt[]>(() => loadAttempts());

  const add = useCallback((attempt: Attempt) => {
    saveAttempt(attempt);
    setAttempts(loadAttempts());
  }, []);

  const refresh = useCallback(() => setAttempts(loadAttempts()), []);

  return { attempts, add, refresh };
}
