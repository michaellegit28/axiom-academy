import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { EmptyState, PageHeader, ProgressBar } from '../components/ui';
import { getSubject } from '../data/subjects';
import { useAttempts } from '../hooks/useAttemptStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { isCurrentAttempt, scoreAttempt, summarizeGenMocks, summarizeHistory } from '../lib/progress';
import { firstName, useStudentName } from '../lib/profile';
import { formatDuration } from '../lib/scoring';
import { clearAttempts } from '../lib/storage';
import type { Attempt } from '../types';

/** Short session type for the history table. */
function shortSessionLabel(attempt: Attempt): string {
  if (attempt.mode === 'mock') return 'Mock';
  if (attempt.mode === 'topic') return 'Topic test';
  return attempt.topic ? 'Topic study' : 'Practice';
}

export default function Progress() {
  useDocumentTitle('Progress');
  const { attempts: allAttempts, refresh } = useAttempts();
  const name = useStudentName();
  const [confirmClear, setConfirmClear] = useState(false);

  const attempts = useMemo(() => allAttempts.filter(isCurrentAttempt), [allAttempts]);
  const earlierCount = allAttempts.length - attempts.length;
  const summary = useMemo(() => summarizeHistory(attempts), [attempts]);
  const genMocks = useMemo(() => summarizeGenMocks(attempts), [attempts]);
  const scored = useMemo(() => attempts.map((attempt) => ({ attempt, ...scoreAttempt(attempt) })), [attempts]);
  const recent = scored.slice(0, 12);
  const mockEstimates = scored.flatMap(({ jambEstimate }) => (jambEstimate === null ? [] : [jambEstimate]));
  const bestEstimate = mockEstimates.length ? Math.max(...mockEstimates) : null;

  // Mock estimates are out of 400, so they are scaled to a percentage for the trend.
  const trend = useMemo(
    () =>
      [...scored]
        .slice(0, 12)
        .reverse()
        .map(({ attempt, result, jambEstimate }) => ({
          id: attempt.id,
          percent: jambEstimate === null ? result.percent : Math.round((jambEstimate / 400) * 100),
        })),
    [scored],
  );

  const clearAll = () => {
    clearAttempts();
    setConfirmClear(false);
    refresh();
  };

  // The Gen Mock checklist is shown even before the first session, so a learner can see what is available.
  const checklist = (
      <section className="card stack-md" aria-labelledby="gen-mock-title">
        <div>
          <h2 id="gen-mock-title" className="section-title">
            Gen Mock checklist
          </h2>
          <p className="small muted">
            A Gen Mock is ticked when you have answered every question in it across your saved sessions.
          </p>
        </div>
        <div className="gen-mock-progress">
          {genMocks.map((subject) => {
            const doneCount = subject.mocks.filter((mock) => mock.done).length;
            return (
              <div key={subject.subject}>
                <h3 className="gen-mock-progress__subject small">
                  {subject.name} · {doneCount} of {subject.mocks.length} complete
                </h3>
                <ul className="gen-mock-checklist" aria-label={`${subject.name} Gen Mocks`}>
                  {subject.mocks.map((mock) => (
                    <li key={mock.mock} className={mock.done ? 'is-done' : undefined}>
                      <Icon name={mock.done ? 'check' : 'target'} size={16} />
                      <span>
                        Gen Mock {mock.mock}
                        <span className="small muted block">
                          {mock.answered} of {mock.total} answered
                        </span>
                      </span>
                      <span className="sr-only">{mock.done ? ', complete' : ', not complete'}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
  );

  if (attempts.length === 0) {
    return (
      <div className="container stack-lg">
        <PageHeader
          eyebrow="Your progress"
          title={name ? `${firstName(name)}’s progress` : 'Progress'}
          description="Your scores and weak topics appear here after your first session."
        />
        <EmptyState
          icon="chart"
          title="No sessions yet"
          description="Complete a practice session or a mock exam and your progress will be recorded in this browser."
          action={{ label: 'Start practising', to: '/subjects' }}
        />
        {checklist}
      </div>
    );
  }

  return (
    <div className="container stack-xl">
      <PageHeader
        eyebrow="Your progress"
        title={name ? `${firstName(name)}’s progress` : 'Progress'}
        description="Built from your own sessions. Stored only in this browser."
        actions={
          confirmClear ? (
            <div className="confirm-inline">
              <span className="small">Delete all progress on this device?</span>
              <button type="button" className="btn btn--danger btn--sm" onClick={clearAll}>
                Yes, delete
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setConfirmClear(false)}>
                Cancel
              </button>
            </div>
          ) : (
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setConfirmClear(true)}>
              <Icon name="trash" size={16} /> Clear progress
            </button>
          )
        }
      />

      {earlierCount > 0 && (
        <p className="small muted">
          {earlierCount === 1 ? '1 earlier session is' : `${earlierCount} earlier sessions are`} not included, because
          those questions have since been rebuilt. They stay on this device until you clear progress.
        </p>
      )}

      <section className="kpi-grid" aria-label="Summary">
        <Kpi label="Sessions" value={String(summary.attemptCount)} />
        <Kpi label="Average score" value={`${summary.averagePercent}%`} />
        <Kpi label="Best practice score" value={`${summary.bestPercent}%`} />
        <Kpi label="Best mock estimate" value={bestEstimate === null ? '—' : `${bestEstimate}/400`} />
        <Kpi label="Questions answered" value={String(summary.questionsAnswered)} />
        <Kpi label="Time practised" value={formatDuration(summary.totalSeconds)} />
      </section>

      {checklist}

      <div className="progress-layout">
        <section className="card" aria-labelledby="trend-title">
          <h2 id="trend-title" className="section-title">
            Recent scores
          </h2>
          <div className="trend" role="list" aria-label="Scores of recent sessions, oldest to newest">
            {trend.map((point) => (
              <div key={point.id} role="listitem" className="trend__item" title={`${point.percent}%`}>
                <span className="trend__bar" style={{ height: `${Math.max(4, point.percent)}%` }} />
                <span className="trend__value small">{point.percent}</span>
              </div>
            ))}
          </div>
          <p className="small muted">
            Last {trend.length} session{trend.length === 1 ? '' : 's'}, oldest to newest. Mock exams are shown as their
            estimate out of 400.
          </p>
        </section>

        <section className="card" aria-labelledby="topics-title">
          <h2 id="topics-title" className="section-title">
            Topic mastery
          </h2>
          {summary.topics.length === 0 ? (
            <p className="muted">Topic breakdowns appear once questions have been answered.</p>
          ) : (
            <ul className="stack-md list-reset">
              {summary.topics.slice(0, 8).map((topic) => (
                <li key={`${topic.subject}-${topic.topic}`}>
                  <div className="row-between small">
                    <span>
                      <strong>{topic.topic}</strong>{' '}
                      <span className="muted">· {getSubject(topic.subject)?.name}</span>
                    </span>
                    <span className="muted">
                      {topic.correct}/{topic.total} · {topic.percent}%
                    </span>
                  </div>
                  <ProgressBar
                    value={topic.percent}
                    label={`${topic.topic} mastery`}
                    tone={topic.percent >= 60 ? 'success' : topic.percent >= 40 ? 'warning' : 'danger'}
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section aria-labelledby="history-title" className="stack-md">
        <h2 id="history-title" className="section-title">
          History
        </h2>
        <div className="card table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Type</th>
                <th scope="col">Subjects</th>
                <th scope="col" className="num">
                  Score
                </th>
                <th scope="col" className="num">
                  Time
                </th>
                <th scope="col">
                  <span className="sr-only">Open</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {recent.map(({ attempt, result, jambEstimate }) => {
                return (
                  <tr key={attempt.id}>
                    <td>{new Date(attempt.finishedAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}</td>
                    <td>
                      <span className="badge badge--muted">{shortSessionLabel(attempt)}</span>
                    </td>
                    <td className="small">
                      {attempt.subjects.map((id) => getSubject(id)?.name ?? id).join(', ')}
                    </td>
                    <td className="num">
                      {jambEstimate === null ? (
                        <strong>{result.percent}%</strong>
                      ) : (
                        <strong title="Estimated JAMB score out of 400">{jambEstimate}/400</strong>
                      )}
                    </td>
                    <td className="num">{formatDuration(attempt.durationSeconds)}</td>
                    <td>
                      <Link to={`/results/${attempt.id}`} className="link-arrow small">
                        Review
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="card kpi">
      <span className="small muted">{label}</span>
      <strong className="kpi__value">{value}</strong>
    </div>
  );
}
