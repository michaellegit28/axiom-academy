import { useCallback, useEffect, useState } from 'react';
import { loadTheme, saveTheme, type ThemePreference } from '../lib/storage';

export type ResolvedTheme = 'light' | 'dark';

function systemTheme(): ResolvedTheme {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Keeps <html data-theme> in sync with the learner's choice. The choice is
 * "system" by default and follows the OS setting live.
 */
export function useTheme() {
  const [preference, setPreference] = useState<ThemePreference>(() => loadTheme());
  const [resolved, setResolved] = useState<ResolvedTheme>(() =>
    preference === 'system' ? systemTheme() : preference,
  );

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    const apply = () => setResolved(preference === 'system' ? (media?.matches ? 'dark' : 'light') : preference);
    apply();
    media?.addEventListener?.('change', apply);
    return () => media?.removeEventListener?.('change', apply);
  }, [preference]);

  useEffect(() => {
    document.documentElement.dataset.theme = resolved;
  }, [resolved]);

  const choose = useCallback((next: ThemePreference) => {
    saveTheme(next);
    setPreference(next);
  }, []);

  return { preference, resolved, choose };
}
