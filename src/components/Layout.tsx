import { useCallback, useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { firstName, useStudentName } from '../lib/profile';
import type { ThemePreference } from '../lib/storage';
import { Brand } from './Brand';
import { Icon } from './Icon';
import { NameDialog } from './NameDialog';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/subjects', label: 'Subjects' },
  { to: '/study', label: 'Study' },
  { to: '/exam', label: 'Mock exam' },
  { to: '/progress', label: 'Progress' },
  { to: '/about', label: 'About' },
] as const;

const THEME_OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export function ThemeSwitch() {
  const { preference, choose } = useTheme();
  return (
    <div className="theme-switch" role="radiogroup" aria-label="Colour theme">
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

function NameChip({ onOpen }: { onOpen: () => void }) {
  const name = useStudentName();
  return (
    <button type="button" className="name-chip" onClick={onOpen}>
      {name ? (
        <>
          <span className="avatar" aria-hidden="true">
            {firstName(name).charAt(0).toUpperCase()}
          </span>
          <span className="name-chip__text">{firstName(name)}</span>
          <span className="sr-only">. Change your name</span>
        </>
      ) : (
        <>
          <Icon name="pencil" size={15} />
          <span className="name-chip__text">Add your name</span>
        </>
      )}
    </button>
  );
}

export function Layout() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [nameOpen, setNameOpen] = useState(false);
  const closeName = useCallback(() => setNameOpen(false), []);

  // Reset scroll and close the mobile menu on every route change.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container site-header__inner">
          <Brand />

          <nav id="primary-menu" className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Primary">
            <ul className="site-nav__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.to === '/'} className="site-nav__link">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <NameChip onOpen={() => setNameOpen(true)} />
            <ThemeSwitch />
            <button
              type="button"
              className="icon-button menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="primary-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name={menuOpen ? 'x' : 'menu'} />
              <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="main" className="site-main" tabIndex={-1}>
        <Outlet />
      </main>

      {nameOpen && <NameDialog onClose={closeName} />}

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div>
            <Brand compact />
            <p className="muted small">
              Practice for JAMB/UTME. Your name and progress are saved only in this browser.
            </p>
          </div>
          <p className="small muted">
            Gen 300+ is an independent study aid and is not affiliated with JAMB. Scores are estimates.
          </p>
        </div>
      </footer>
    </div>
  );
}
