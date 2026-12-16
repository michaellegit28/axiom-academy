import { Icon } from '../components/Icon';
import { StatusBadge, formatEventDates } from '../components/KeyDates';
import { PageHeader } from '../components/ui';
import { ANNOUNCEMENTS, EXAM_BOARDS, type ExamBoard } from '../data/examBoards';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useNow } from '../hooks/useNow';
import { countdownLabel, formatRemaining, groupDates, nextKeyDate, type DateEntry } from '../lib/countdown';

function formatDay(day: string): string {
  return new Date(`${day}T12:00:00+01:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Africa/Lagos',
  });
}

/** One date in a list: the board, what happens, when, and a countdown or status on the right. */
function DateRow({ entry, showStatus }: { entry: DateEntry; showStatus: boolean }) {
  const { board, event, countdown } = entry;
  return (
    <li className="date-row">
      <div className="date-row__main">
        <span className="date-row__board">{board.name}</span>
        <span className="date-row__label">{event.label}</span>
        <span className="small muted">{formatEventDates(event)}</span>
        {event.note && <span className="small muted">{event.note}</span>}
      </div>
      <div className="date-row__side">
        {showStatus && <StatusBadge status={event.status} />}
        {countdown && countdown.state !== 'past' && (
          <span className="countdown">
            {countdownLabel(event.kind, countdown.state)} {formatRemaining(countdown)}
          </span>
        )}
      </div>
    </li>
  );
}

function Section({
  id,
  title,
  description,
  children,
  muted = false,
}: {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <section className={`stack-md date-section${muted ? ' date-section--muted' : ''}`} aria-labelledby={id}>
      <div className="date-section__head">
        <h2 id={id} className="section-title">
          {title}
        </h2>
        {description && <p className="small muted">{description}</p>}
      </div>
      {children}
    </section>
  );
}

function SourcesCard({ board }: { board: ExamBoard }) {
  return (
    <article className="card board-source">
      <div className="board-source__head">
        <h3 className="step__title">{board.name}</h3>
        <span className="small muted">
          {board.country} · checked {formatDay(board.checked)}
        </span>
      </div>
      <ul className="board-source__links list-reset small">
        {board.sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.label}
            </a>
          </li>
        ))}
      </ul>
      {board.contribute && (
        <div className="board-source__contribute">
          <p className="small">{board.contribute.text}</p>
          <a className="btn btn--primary btn--sm" href={board.contribute.url} target="_blank" rel="noopener noreferrer">
            {board.contribute.cta}
          </a>
        </div>
      )}
    </article>
  );
}

export default function ExamDates() {
  useDocumentTitle('Exam dates');
  const now = useNow(60_000);
  const next = nextKeyDate(EXAM_BOARDS, now);
  const groups = groupDates(EXAM_BOARDS, now);
  const updates = [...ANNOUNCEMENTS].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="container stack-xl prose-width">
      <PageHeader
        eyebrow="Exam dates"
        title="Key dates for every board"
        description="Confirmed dates come first. Dates that are not yet confirmed are at the bottom. All times are Nigeria time."
      />

      {next && (
        <section className="card key-date" aria-label="Next key date">
          <div className="key-date__copy">
            <p className="eyebrow">Next confirmed date</p>
            <p className="key-date__countdown">
              <strong>{next.board.name}</strong>: {next.event.label}
            </p>
            <p className="key-date__countdown">
              <strong>{countdownLabel(next.event.kind, next.countdown.state)}</strong> {formatRemaining(next.countdown)}
            </p>
          </div>
        </section>
      )}

      {groups.live.length > 0 && (
        <Section id="live-title" title="Open now" description="Confirmed and running at the moment.">
          <ul className="date-list list-reset">
            {groups.live.map((entry) => (
              <DateRow key={entry.event.id} entry={entry} showStatus={false} />
            ))}
          </ul>
        </Section>
      )}

      <Section id="upcoming-title" title="Coming up" description="Confirmed by the board or the government.">
        {groups.upcoming.length > 0 ? (
          <ul className="date-list list-reset">
            {groups.upcoming.map((entry) => (
              <DateRow key={entry.event.id} entry={entry} showStatus={false} />
            ))}
          </ul>
        ) : (
          <p className="muted">No confirmed dates are coming up.</p>
        )}
      </Section>

      <Section id="updates-title" title="Latest updates" description="Newest first.">
        <ol className="updates list-reset">
          {updates.map((item) => (
            <li key={item.id} className="card update">
              <p className="small muted">{formatDay(item.date)}</p>
              <h3 className="step__title">{item.title}</h3>
              <p className="muted">{item.body}</p>
              {item.source && (
                <a className="small" href={item.source.url} target="_blank" rel="noopener noreferrer">
                  {item.source.label}
                </a>
              )}
            </li>
          ))}
        </ol>
      </Section>

      {groups.unverified.length > 0 && (
        <Section
          id="unverified-title"
          title="Not yet confirmed"
          description="Proposed, pending or disputed. Check the official source before you plan around these dates."
          muted
        >
          <ul className="date-list list-reset">
            {groups.unverified.map((entry) => (
              <DateRow key={entry.event.id} entry={entry} showStatus />
            ))}
          </ul>
        </Section>
      )}

      <section className="stack-md" aria-labelledby="sources-title">
        <h2 id="sources-title" className="section-title">
          <Icon name="book" size={20} /> Sources
        </h2>
        <div className="sources-grid">
          {EXAM_BOARDS.map((board) => (
            <SourcesCard key={board.id} board={board} />
          ))}
        </div>
      </section>
    </div>
  );
}
