import { useTheme } from '../hooks/useTheme';
import type { ThemePreference } from '../lib/storage';

const THEME_OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: 'system', label: 'Match device' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

/** Three-way appearance choice. Lives on the About page, out of the way of study. */
export function ThemeSwitch() {
  const { preference, choose } = useTheme();
  return (
    <div className="theme-switch" role="radiogroup" aria-label="Appearance">
      {THEME_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={preference === option.value}
          className={preference === option.value ? 'theme-switch__btn is-active' : 'theme-switch__btn'}
          onClick={() => choose(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
