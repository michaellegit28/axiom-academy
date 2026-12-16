import { Link } from 'react-router-dom';
import { EXAM_BOARDS, type DateStatus, type ExamEvent } from '../data/examBoards';
import { countdownLabel, formatRemaining, nextKeyDate } from '../lib/countdown';
import { Icon } from './Icon';

const STATUS_TEXT: Record<DateStatus, string> = {
  official: 'Official',
  check: 'Check the source',
  proposed: 'Proposed',
  pending: 'Not yet published',
};

/** "15 Mar – 25 Mar 2027", "15 Jan 2027", or the plain-text timing. */
export function formatEventDates(event: ExamEvent): string {
  if (!event.start) return event.when ?? 'Date to be announced';
  const fmt = (day: string, withYear: boolean) => {
    const date = new Date(`${day}T12:00:00+01:00`);
    return date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: withYear ? 'numeric' : undefined,
      timeZone: 'Africa/Lagos',
    });
  };
  if (!event.end || event.end === event.start) return fmt(event.start, true);
  return `${fmt(event.start, false)} – ${fmt(event.end, true)}`;
}

export function StatusBadge({ status }: { status: DateStatus }) {
  return <span className={`status status--${status}`}>{STATUS_TEXT[status]}</span>;
}

/** Home card: the nearest key date, with a live countdown and a link to every board. */
export function NextKeyDateCard({ now }: { now: number }) {
  const next = nextKeyDate(EXAM_BOARDS, now);
  return (
    <section className="card key-date" aria-labelledby="next-date-title">
      <div className="key-date__copy">
        <p className="eyebrow">Next key date</p>
        {next ? (
          <>
            <h2 id="next-date-title" className="section-title">
              {next.board.name}: {next.event.label}
            </h2>
            <p className="key-date__countdown">
              <strong>{countdownLabel(next.event.kind, next.countdown.state)}</strong>{' '}
              {formatRemaining(next.countdown)}
            </p>
            <p className="small muted">{formatEventDates(next.event)}</p>
          </>
        ) : (
          <h2 id="next-date-title" className="section-title">
            No upcoming dates
          </h2>
        )}
      </div>
      <Link to="/dates" className="btn btn--ghost">
        All exam dates <Icon name="arrow-right" size={16} />
      </Link>
    </section>
  );
}
