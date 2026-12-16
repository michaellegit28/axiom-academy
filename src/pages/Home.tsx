import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import { EmptyState } from '../components/ui';
import { Icon } from '../components/Icon';
import { QuasarsStrip } from '../components/QuasarsTeam';
import { NextKeyDateCard } from '../components/KeyDates';
import { useNow } from '../hooks/useNow';
import { ShareButton } from '../components/ShareButton';
import { NameForm } from '../components/NameForm';
import { QUESTIONS } from '../data/questions';
import { SUBJECTS } from '../data/subjects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useAttempts } from '../hooks/useAttemptStore';
import { summarizeHistory } from '../lib/progress';
import { firstName, timeGreeting, useStudentName } from '../lib/profile';
import { loadMockDraft } from '../lib/storage';

export default function Home() {
  useDocumentTitle();
  const { attempts } = useAttempts();
  const draft = useMemo(() => loadMockDraft(), []);
  const name = useStudentName();
  const now = useNow(60_000);
  const summary = useMemo(() => summarizeHistory(attempts), [attempts]);
  // Only suggest a topic that genuinely needs work.
  const focusTopic = summary.topics.find((topic) => topic.percent < 70);

  return (
    <div className="container stack-xl">
      <section className="hero">
        <div className="hero__copy">
          <p className="eyebrow">
            {name ? `${timeGreeting()}, ${firstName(name)}` : 'JAMB / UTME preparation'}
          </p>
          <h1 className="hero__title">
            {name ? 'Ready for today’s practice?' : 'Practise like exam day.'}
            <span className="hero__title-accent"> Learn from every mistake.</span>
          </h1>
          <p className="hero__lead">
            Timed mock exams and subject practice, with a clear reason behind every answer.
          </p>
          <div className="hero__actions">
            <Link to="/exam" className="btn btn--primary btn--lg">
              <Icon name="timer" size={18} /> Start a mock exam
            </Link>
            <Link to="/subjects" className="btn btn--ghost btn--lg">
              Practise by subject <Icon name="arrow-right" size={18} />
            </Link>
            <ShareButton />
          </div>
          <dl className="hero__stats">
            <div>
              <dt>Subjects</dt>
              <dd>{SUBJECTS.length}</dd>
            </div>
            <div>
              <dt>Original questions</dt>
              <dd>{QUESTIONS.length}</dd>
            </div>
            <div>
              <dt>Your sessions</dt>
              <dd>{summary.attemptCount}</dd>
            </div>
          </dl>
        </div>

        <aside className="hero__panel card" aria-label="Your latest progress">
          <p className="eyebrow">Your progress</p>
          {summary.attemptCount > 0 ? (
            <>
              <p className="hero__panel-figure">{summary.averagePercent}%</p>
              <p className="muted">Average across {summary.attemptCount} session{summary.attemptCount === 1 ? '' : 's'}</p>
              {focusTopic && (
                <div className="callout">
                  <Icon name="target" size={18} />
                  <span>
                    Focus next on <strong>{focusTopic.topic}</strong> ({focusTopic.percent}%)
                  </span>
                </div>
              )}
              <Link to="/progress" className="link-arrow">
                View full progress <Icon name="arrow-right" size={16} />
              </Link>
            </>
          ) : (
            <>
              <p className="hero__panel-figure hero__panel-figure--muted">—</p>
              <p className="muted">
                Finish your first session and your average, best score and weak topics will appear here.
              </p>
            </>
          )}
        </aside>
      </section>

      {!name && (
        <section className="card welcome" aria-labelledby="welcome-title">
          <div className="welcome__copy">
            <p className="eyebrow">Welcome to Gen 300+</p>
            <h2 id="welcome-title" className="section-title">
              What should we call you?
            </h2>
            <p className="muted">We will greet you by name and show it on your results. It stays on this device.</p>
          </div>
          <NameForm submitLabel="Continue" compact />
        </section>
      )}

      {draft && (
        <section aria-label="Resume exam">
          <div className="resume card">
            <div>
              <p className="eyebrow">Unfinished mock exam</p>
              <p className="resume__text">Pick up where you stopped — your answers are saved in this browser.</p>
            </div>
            <Link to="/exam/run" className="btn btn--primary">
              Resume exam <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </section>
      )}

      <NextKeyDateCard now={now} />

      <QuasarsStrip />

      {QUESTIONS.length === 0 && (
        <EmptyState title="No questions yet" description="The question bank is being prepared." />
      )}
    </div>
  );
}
