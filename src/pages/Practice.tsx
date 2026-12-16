import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Calculator } from '../components/Calculator';
import { EmptyState, PageHeader, ProgressBar } from '../components/ui';
import { Icon } from '../components/Icon';
import { QuestionCard } from '../components/QuestionCard';
import { QUESTIONS, mockOf } from '../data/questions';
import { GEN_MOCK_COUNT, MOCK_BLUEPRINT } from '../data/blueprint';
import { getSubject } from '../data/subjects';
import { useAttempts } from '../hooks/useAttemptStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { createAttempt } from '../lib/attempts';
import { firstName, useStudentName } from '../lib/profile';
import { shuffle } from '../lib/scoring';
import type { Question, SubjectId } from '../types';

const QUICK_SIZES = [5, 10, 20, 40] as const;
const GEN_MOCKS = Array.from({ length: GEN_MOCK_COUNT }, (_, index) => index + 1);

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

interface PracticeSessionProps {
  subjectId: SubjectId;
  /** Question source. Defaults to the JAMB bank. */
  bank?: readonly Question[];
  /** Name shown in the header and session footer. Defaults to the subject name. */
  title?: string;
  /** Whether the bank is split into Gen Mocks. Banks without Gen Mocks hide the picker. */
  mocks?: boolean;
}

export function PracticeSession({ subjectId, bank = QUESTIONS, title, mocks = true }: PracticeSessionProps) {
  const navigate = useNavigate();
  const { add } = useAttempts();
  const name = useStudentName();
  const subject = getSubject(subjectId);
  const label = title ?? subject?.name ?? 'Practice';

  const topics = useMemo(
    () => [...new Set(bank.filter((q) => q.subject === subjectId).map((q) => q.topic))],
    [subjectId, bank],
  );

  const [topic, setTopic] = useState<string>('all');
  // Every subject is published in five Gen Mocks. The learner picks one.
  const [mock, setMock] = useState<number>(1);
  // Kept as text so the learner can type freely; clamped to the pool when used.
  const [sizeText, setSizeText] = useState<string>('10');
  const [instant, setInstant] = useState(true);

  const [session, setSession] = useState<{
    questions: Question[];
    answers: Record<string, number | null>;
    index: number;
    startedAt: string;
    startedMs: number;
  } | null>(null);

  const pool = useMemo(
    () =>
      bank.filter(
        (q) =>
          q.subject === subjectId &&
          (!mocks || mockOf(q) === mock) &&
          (topic === 'all' || q.topic === topic),
      ),
    [bank, subjectId, topic, mock, mocks],
  );

  const requested = Number.parseInt(sizeText, 10);
  const size = pool.length === 0 ? 0 : Math.min(pool.length, Math.max(1, Number.isNaN(requested) ? 1 : requested));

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
    const questions = shuffle(pool).slice(0, size);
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
          title={label}
          description={
            name
              ? `${firstName(name)}, choose how many questions you want today. Pick any number, from one to the whole topic.`
              : 'Choose how many questions you want. Pick any number, from one to the whole topic.'
          }
          actions={
            <Link to="/subjects" className="btn btn--ghost btn--sm">
              <Icon name="arrow-left" size={16} /> All subjects
            </Link>
          }
        />

        <div className="setup card">
          {mocks && (
            <fieldset className="field-group">
              <legend>Gen Mock</legend>
              <select
                className="gen-mock-select"
                value={mock}
                onChange={(event) => setMock(Number(event.target.value))}
                aria-label="Gen Mock"
              >
                {GEN_MOCKS.map((n) => (
                  <option key={n} value={n}>
                    Gen Mock {n}
                  </option>
                ))}
              </select>
              <p className="small muted">Each Gen Mock is a full paper of {MOCK_BLUEPRINT[subjectId]} questions. Practise one at a time.</p>
            </fieldset>
          )}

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
            <legend>How many questions</legend>
            <div className="count-picker">
              <div className="chip-picker" role="group" aria-label="Quick choices">
                {QUICK_SIZES.filter((n) => n <= pool.length).map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={size === n ? 'chip-option is-active' : 'chip-option'}
                    aria-pressed={size === n}
                    onClick={() => setSizeText(String(n))}
                  >
                    {n}
                  </button>
                ))}
                <button
                  type="button"
                  className={size === pool.length && pool.length > 0 ? 'chip-option is-active' : 'chip-option'}
                  aria-pressed={size === pool.length && pool.length > 0}
                  onClick={() => setSizeText(String(pool.length))}
                  disabled={pool.length === 0}
                >
                  All {pool.length}
                </button>
              </div>
              <label className="count-input">
                <span className="small muted">Or type any number</span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={Math.max(1, pool.length)}
                  value={sizeText}
                  onChange={(event) => setSizeText(event.target.value)}
                  aria-describedby="count-help"
                />
              </label>
            </div>
            <p id="count-help" className="small muted">
              {pool.length === 0
                ? 'No questions for this topic yet.'
                : `You will answer ${size} of the ${pool.length} question${pool.length === 1 ? '' : 's'} available.`}
            </p>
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
              Questions are shuffled each time you start. A calculator is available during practice.
            </p>
            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={start}
              disabled={pool.length === 0 || size === 0}
            >
              <Icon name="play" size={16} /> Start {size > 0 ? size : ''} question{size === 1 ? '' : 's'}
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
          key={current.id}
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

      <p className="small muted">
        {name ? `${firstName(name)}, you` : 'You'} are practising {label}. Your score is saved to this browser when
        you finish.
      </p>

      <Calculator />
    </div>
  );
}
