import { PageHeader } from '../components/ui';
import { Icon } from '../components/Icon';
import { StatusBadge, formatEventDates } from '../components/KeyDates';
import { ANNOUNCEMENTS, EXAM_BOARDS, type ExamBoard } from '../data/examBoards';
import { countdownFor, countdownLabel, formatRemaining, nextKeyDate } from '../lib/countdown';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useNow } from '../hooks/useNow';

function formatDay(day: string): string {
  return new Date(`${day}T12:00:00+01:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Africa/Lagos',
  });
}

function BoardCard({ board, now }: { board: ExamBoard; now: number }) {
  return (
    <article className="card board" aria-labelledby={`board-${board.id}`}>
      <header className="board__head">
        <div>
          <p className="eyebrow">{board.country}</p>
          <h2 id={`board-${board.id}`} className="section-title">
            {board.name}
          </h2>
          <p className="small muted">{board.exam}</p>
        </div>
        <p className="small muted">Checked {formatDay(board.checked)}</p>
      </header>

      <ul className="board__events list-reset">
        {board.events.map((event) => {
          const countdown = countdownFor(event, now);
          return (
            <li key={event.id} className="board__event">
              <div className="board__event-main">
                <span className="board__event-label">{event.label}</span>
                <span className="small muted">{formatEventDates(event)}</span>
                {event.note && <span className="small muted">{event.note}</span>}
              </div>
              <div className="board__event-side">
                <StatusBadge status={event.status} />
                {countdown && countdown.state !== 'past' && (
                  <span className="countdown">
                    {countdownLabel(event.kind, countdown.state)} {formatRemaining(countdown)}
                  </span>
                )}
                {countdown?.state === 'past' && (
                  <span className="countdown countdown--past">{countdownLabel(event.kind, 'past')}</span>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {board.contribute && (
        <div className="board__contribute">
          <p className="small">{board.contribute.text}</p>
          <a className="btn btn--primary btn--sm" href={board.contribute.url} target="_blank" rel="noopener noreferrer">
            {board.contribute.cta}
          </a>
        </div>
      )}

      <footer className="board__sources small muted">
        <span>Sources: </span>
        {board.sources.map((source, index) => (
          <span key={source.url}>
            {index > 0 && ' · '}
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.label}
            </a>
          </span>
        ))}
      </footer>
    </article>
  );
}

export default function ExamDates() {
  useDocumentTitle('Exam dates');
  const now = useNow(60_000);
  const next = nextKeyDate(EXAM_BOARDS, now);
  const updates = [...ANNOUNCEMENTS].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="container stack-xl prose-width">
      <PageHeader
        eyebrow="Exam dates"
        title="Dates for every board"
        description="Registration, mock and exam dates in Nigeria time. Check the source before you rely on a date."
      />

      {next && (
        <section className="card key-date" aria-label="Next key date">
          <div className="key-date__copy">
            <p className="eyebrow">Next key date</p>
            <p className="key-date__countdown">
              <strong>{next.board.name}</strong>: {next.event.label}
            </p>
            <p className="key-date__countdown">
              <strong>{countdownLabel(next.event.kind, next.countdown.state)}</strong>{' '}
              {formatRemaining(next.countdown)}
            </p>
          </div>
        </section>
      )}

      <section className="stack-md" aria-labelledby="updates-title">
        <h2 id="updates-title" className="section-title">
          <Icon name="spark" size={20} /> Updates
        </h2>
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
      </section>

      <section className="stack-md" aria-labelledby="boards-title">
        <h2 id="boards-title" className="section-title">
          Exam boards
        </h2>
        {EXAM_BOARDS.map((board) => (
          <BoardCard key={board.id} board={board} now={now} />
        ))}
      </section>
    </div>
  );
}
