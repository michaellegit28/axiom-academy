import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon, type IconName } from './Icon';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, actions }: PageHeaderProps) {
  return (
    <header className="page-header">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="page-header__title">{title}</h1>
        {description && <p className="page-header__lead">{description}</p>}
      </div>
      {actions && <div className="page-header__actions">{actions}</div>}
    </header>
  );
}

interface EmptyStateProps {
  icon?: IconName;
  title: string;
  description?: string;
  action?: { label: string; to: string };
}

export function EmptyState({ icon = 'info', title, description, action }: EmptyStateProps) {
  return (
    <div className="empty card">
      <span className="empty__icon">
        <Icon name={icon} size={24} />
      </span>
      <h2 className="empty__title">{title}</h2>
      {description && <p className="muted">{description}</p>}
      {action && (
        <Link to={action.to} className="btn btn--primary">
          {action.label}
        </Link>
      )}
    </div>
  );
}

interface ProgressBarProps {
  value: number;
  label: string;
  tone?: 'primary' | 'danger' | 'success' | 'warning';
}

export function ProgressBar({ value, label, tone = 'primary' }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div
      className={`progress progress--${tone}`}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
    >
      <span className="progress__fill" style={{ width: `${clamped}%` }} />
    </div>
  );
}

interface ScoreRingProps {
  percent: number;
  label?: string;
}

/** Donut gauge for the headline score. Uses conic-gradient so it stays crisp at any size. */
export function ScoreRing({ percent, label = 'Score' }: ScoreRingProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  return (
    <div
      className="score-ring"
      role="img"
      aria-label={`${label}: ${clamped} percent`}
      style={{ ['--score' as string]: `${clamped * 3.6}deg` }}
    >
      <div className="score-ring__inner">
        <strong>{clamped}%</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}
