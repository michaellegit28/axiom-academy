import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { EmptyState, PageHeader, ProgressBar } from '../components/ui';
import { Icon } from '../components/Icon';
import { QuestionCard } from '../components/QuestionCard';
import { QUESTIONS } from '../data/questions';
import { getSubject } from '../data/subjects';
import { useAttempts } from '../hooks/useAttemptStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { createAttempt } from '../lib/attempts';
import { shuffle } from '../lib/scoring';
import type { Question, SubjectId } from '../types';

const SIZE_OPTIONS = [5, 10, 20, 'all'] as const;
type SizeOption = (typeof SIZE_OPTIONS)[number];

export default function Practice() {
  const { subjectId } = useParams();
  const subject = getSubject(subjectId ?? '');

  useDocumentTitle(subject ? `Practise ${subject.name}` : 'Practice');

  if (!subject) {
    return (
      <div className="container">
        <EmptyState
          icon="alert"
          title="We could not find that subject"
          description="Choose a subject from the list to start practising."
          action={{ label: 'Browse subjects', to: '/subjects' }}
        />
      </div>
    );
  }

  // Keyed by subject so a different subject always starts with a fresh session.
  return <PracticeSession key={subject.id} subjectId={subject.id} />;
}

function PracticeSession({ subjectId }: { subjectId: SubjectId }) {
  const navigate = useNavigate();
  const { add } = useAttempts();
  const subject = getSubject(subjectId);

  const topics = useMemo(
    () => [...new Set(QUESTIONS.filter((q) => q.subject === subjectId).map((q) => q.topic))],
    [subjectId],
  );

  const [topic, setTopic] = useState<string>('all');
  const [size, setSize] = useState<SizeOption>(10);
  const [instant, setInstant] = useState(true);

  const [session, setSession] = useState<{
    questions: Question[];
    answers: Record<string, number | null>;
    index: number;
    startedAt: string;
    startedMs: number;
  } | null>(null);

  const pool = useMemo(
    () => QUESTIONS.filter((q) => q.subject === subjectId && (topic === 'all' || q.topic === topic)),
    [subjectId, topic],
  );

  // Handlers use functional updates so they are safe to call from the keyboard
  // hook, which stays mounted for the whole component lifetime.
  const select = (option: number) =>
    setSession((prev) => {
      if (!prev) return prev;
      const question = prev.questions[prev.index];
      if (!question) return prev;
      const existing = prev.answers[question.id] ?? null;
      if (instant && existing !== null) return prev;
      return { ...prev, answers: { ...prev.answers, [question.id]: option } };
    });

  const move = (delta: number) =>
    setSession((prev) => {
      if (!prev) return prev;
      const next = prev.index + delta;
      if (next < 0 || next >= prev.questions.length) return prev;
      return { ...prev, index: next };
    });

  useKeyboardShortcuts(
    { onSelect: select, onNext: () => move(1), onPrevious: () => move(-1) },
    session !== null,
  );

  const start = () => {
    const picked = shuffle(pool);
    const questions = size === 'all' ? picked : picked.slice(0, size);
    setSession({
      questions,
      answers: {},
      index: 0,
      startedAt: new Date().toISOString(),
      startedMs: Date.now(),
    });
  };

  if (!session) {
    return (
      <div className="container stack-lg">
        <PageHeader
          eyebrow="Practice"
          title={subject?.name ?? 'Practice'}
          description="Set up a short session. Questions are shuffled each time you start."
          actions={
            <Link to="/subjects" className="btn btn--ghost btn--sm">
              <Icon name="arrow-left" size={16} /> All subjects
            </Link>
          }
        />

        <div className="setup card">
          <fieldset className="field-group">
            <legend>Topic</legend>
            <div className="chip-picker">
              {['all', ...topics].map((value) => (
                <button
                  key={value}
                  type="button"
                  className={topic === value ? 'chip-option is-active' : 'chip-option'}
                  aria-pressed={topic === value}
                  onClick={() => setTopic(value)}
                >
                  {value === 'all' ? 'All topics' : value}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="field-group">
            <legend>Number of questions</legend>
            <div className="chip-picker">
              {SIZE_OPTIONS.map((option) => (
                <button
                  key={String(option)}
                  type="button"
                  className={size === option ? 'chip-option is-active' : 'chip-option'}
                  aria-pressed={size === option}
                  onClick={() => setSize(option)}
                >
                  {option === 'all' ? 'All' : option}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="switch">
            <input type="checkbox" checked={instant} onChange={(event) => setInstant(event.target.checked)} />
            <span className="switch__track" aria-hidden="true" />
            <span>
              <strong>Show the answer after each question</strong>
              <span className="muted small block">Turn off to practise under exam conditions.</span>
            </span>
          </label>

          <div className="setup__footer">
            <p className="muted small">
              {pool.length} question{pool.length === 1 ? '' : 's'} available
              {pool.length === 0 ? ' for this topic.' : '.'}
            </p>
            <button type="button" className="btn btn--primary btn--lg" onClick={start} disabled={pool.length === 0}>
              <Icon name="play" size={16} /> Start practice
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { questions, answers, index, startedAt, startedMs } = session;
  const current = questions[index];
  const answeredCount = Object.values(answers).filter((v) => v !== null && v !== undefined).length;
  const isLast = index === questions.length - 1;
  const selected = current ? (answers[current.id] ?? null) : null;
  const locked = instant && selected !== null;

  const finish = () => {
    const attempt = createAttempt({
      mode: 'practice',
      subjects: [subjectId],
      questions,
      answers,
      startedAt,
      durationSeconds: (Date.now() - startedMs) / 1000,
    });
    add(attempt);
    navigate(`/results/${attempt.id}`);
  };

  return (
    <div className="container session stack-lg">
      <div className="session__bar">
        <div className="session__progress">
          <span className="small muted">
            {answeredCount} of {questions.length} answered
          </span>
          <ProgressBar value={(answeredCount / questions.length) * 100} label="Session progress" />
        </div>
        <button type="button" className="btn btn--ghost btn--sm" onClick={finish}>
          End &amp; see results
        </button>
      </div>

      {current && (
        <QuestionCard
          question={current}
          position={index}
          total={questions.length}
          selected={selected}
          onSelect={select}
          revealAnswer={instant}
          disabled={locked}
        />
      )}

      <nav className="session__nav" aria-label="Question navigation">
        <button type="button" className="btn btn--ghost" onClick={() => move(-1)} disabled={index === 0}>
          <Icon name="arrow-left" size={16} /> Previous
        </button>
        <span className="small muted kbd-hint">Keys: 1–4 or A–D to answer · ← → to move</span>
        {isLast ? (
          <button type="button" className="btn btn--primary" onClick={finish}>
            Finish session <Icon name="check" size={16} />
          </button>
        ) : (
          <button type="button" className="btn btn--primary" onClick={() => move(1)}>
            Next <Icon name="arrow-right" size={16} />
          </button>
        )}
      </nav>

      <p className="small muted">Practising {subject?.name}. Your score is saved to this browser when you finish.</p>
    </div>
  );
}
