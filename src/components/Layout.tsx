import { useCallback, useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useStarfield } from '../hooks/useStarfield';
import { useTheme } from '../hooks/useTheme';
import { firstName, useStudentName } from '../lib/profile';
import { Brand } from './Brand';
import { Starfield } from './Starfield';
import { Icon, type IconName } from './Icon';
import { NameDialog } from './NameDialog';
import { ShareButton } from './ShareButton';

/** The five destinations of the bottom bar, in the order a student uses them. */
const TABS: { to: string; label: string; icon: IconName; end?: boolean }[] = [
  { to: '/', label: 'Home', icon: 'home', end: true },
  { to: '/study', label: 'Study', icon: 'book' },
  { to: '/exam', label: 'Mock', icon: 'timer' },
  { to: '/progress', label: 'Progress', icon: 'chart' },
  { to: '/downloads', label: 'Downloads', icon: 'download' },
];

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

/** One-tap light/dark toggle for the top bar. The full three-way choice is on About. */
function ThemeToggle() {
  const { resolved, choose } = useTheme();
  const dark = resolved === 'dark';
  return (
    <button
      type="button"
      className="icon-button"
      onClick={() => choose(dark ? 'light' : 'dark')}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Light theme' : 'Dark theme'}
    >
      <Icon name={dark ? 'sun' : 'moon'} size={18} />
    </button>
  );
}

export function Layout() {
  const location = useLocation();
  const [nameOpen, setNameOpen] = useState(false);
  const closeName = useCallback(() => setNameOpen(false), []);
  const { enabled: starfieldOn } = useStarfield();

  // Reset scroll on every route change, as an app screen does.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [location.pathname]);

  return (
    <div className="app">
      {starfieldOn && <Starfield />}
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="topbar">
        <div className="topbar__inner">
          <Brand compact />
          {/* Website navigation for tablets and desktops. Phones use the bottom bar below. */}
          <nav className="topnav" aria-label="Site">
            <ul className="topnav__list">
              {TABS.map((tab) => (
                <li key={tab.to}>
                  <NavLink to={tab.to} end={tab.end} className="topnav__link">
                    {tab.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <NavLink to="/about" className="topnav__link">
                  About
                </NavLink>
              </li>
            </ul>
          </nav>
          <div className="topbar__actions">
            <NameChip onOpen={() => setNameOpen(true)} />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="main" className="site-main" tabIndex={-1}>
        <Outlet />
        <p className="app-note small muted">
          The Quasars is a team of developers, in collaboration with Gen 300+. Gen 300+ is an independent study aid, not affiliated with JAMB.{' '}
          <NavLink to="/about">About and privacy</NavLink>
        </p>
        <p className="app-note__share">
          <ShareButton className="btn btn--ghost btn--sm" />
        </p>
      </main>

      <nav className="tabbar" aria-label="Main">
        <ul className="tabbar__list">
          {TABS.map((tab) => (
            <li key={tab.to}>
              <NavLink to={tab.to} end={tab.end} className="tabbar__link">
                <span className="tabbar__icon" aria-hidden="true">
                  <Icon name={tab.icon} size={22} />
                </span>
                <span className="tabbar__label">{tab.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {nameOpen && <NameDialog onClose={closeName} />}
    </div>
  );
}
