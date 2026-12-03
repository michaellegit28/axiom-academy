import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import { EmptyState, PageHeader } from '../components/ui';
import { Icon, type IconName } from '../components/Icon';
import { QUESTIONS } from '../data/questions';
import { SUBJECTS } from '../data/subjects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useAttempts } from '../hooks/useAttemptStore';
import { summarizeHistory } from '../lib/progress';
import { loadMockDraft } from '../lib/storage';

const FEATURES: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'timer',
    title: 'Exam-style mock',
    body: 'A full timed session with a question navigator, flags and a submit review, so practice feels like the real screen.',
  },
  {
    icon: 'book',
    title: 'Explanations that teach',
    body: 'Every answer comes with a short reason, so a wrong guess becomes a lesson you keep.',
  },
  {
    icon: 'target',
    title: 'Weak topics, surfaced',
    body: 'Your results are grouped by topic, so you always know what to revise next.',
  },
  {
    icon: 'shield',
    title: 'Private by design',
    body: 'No sign-up and no tracking. Your progress lives in this browser and never leaves it.',
  },
];

export default function Home() {
  useDocumentTitle();
  const { attempts } = useAttempts();
  const draft = useMemo(() => loadMockDraft(), []);
  const summary = useMemo(() => summarizeHistory(attempts), [attempts]);
  // Only suggest a topic that genuinely needs work.
  const focusTopic = summary.topics.find((topic) => topic.percent < 70);

  return (
    <div className="container stack-xl">
      <section className="hero">
        <div className="hero__copy">
          <p className="eyebrow">JAMB / UTME preparation</p>
          <h1 className="hero__title">
            Practise like exam day.
            <span className="hero__title-accent"> Learn from every mistake.</span>
          </h1>
          <p className="hero__lead">
            Timed mock exams, subject practice and clear explanations, built to help you find your weak
            topics before the real examination does.
          </p>
          <div className="hero__actions">
            <Link to="/exam" className="btn btn--primary btn--lg">
              <Icon name="timer" size={18} /> Start a mock exam
            </Link>
            <Link to="/subjects" className="btn btn--ghost btn--lg">
              Practise by subject <Icon name="arrow-right" size={18} />
            </Link>
          </div>
          <dl className="hero__stats">
            <div>
              <dt>Subjects</dt>
              <dd>{SUBJECTS.length}</dd>
            </div>
            <div>
              <dt>Questions in preview</dt>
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

      <section aria-labelledby="features-title">
        <PageHeader eyebrow="Why Gen 300+" title="Built for focused revision" />
        <div className="feature-grid">
          {FEATURES.map((feature) => (
            <article key={feature.title} className="card feature">
              <span className="feature__icon">
                <Icon name={feature.icon} size={22} />
              </span>
              <h2 className="feature__title">{feature.title}</h2>
              <p className="muted">{feature.body}</p>
            </article>
          ))}
        </div>
      </section>

      {QUESTIONS.length === 0 && (
        <EmptyState title="No questions yet" description="The question bank is being prepared." />
      )}
    </div>
  );
}
