import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Calculator } from '../components/Calculator';
import { Icon } from '../components/Icon';
import { QuestionCard } from '../components/QuestionCard';
import { EmptyState, PageHeader, ProgressBar } from '../components/ui';
import { QUESTIONS } from '../data/questions';
import { GEN_MOCK_COUNT } from '../data/blueprint';
import { getSubject } from '../data/subjects';
import { useAttempts } from '../hooks/useAttemptStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { createAttempt } from '../lib/attempts';
import { firstName, useStudentName } from '../lib/profile';
import {
  STATUS_LABEL,
  findTopic,
  sessionSize,
  studyTopics,
  topicPool,
  type StudyMode,
  type TopicStudy,
} from '../lib/study';
import { shuffle } from '../lib/scoring';
import type { Question, Subject } from '../types';

const QUICK_SIZES = [5, 10, 20] as const;
const DEFAULT_SIZE = '10';

export default function StudyTopicPage() {
  const { subjectId, topicSlug } = useParams();
  const subject = getSubject(subjectId ?? '');
  const summary = subject ? findTopic(subject.id, topicSlug ?? '') : undefined;

  useDocumentTitle(summary && subject ? `${summary.topic} · ${subject.name}` : 'Study by topic');

  if (!subject || !summary) {
    return (
      <div className="container">
        <EmptyState
          icon="alert"
          title="We could not find that topic"
          description="Choose a topic from the study list to start."
          action={{ label: 'Study by topic', to: '/study' }}
        />
      </div>
    );
  }

  // Keyed by topic so moving to another topic always starts with a fresh screen.
  return <TopicView key={`${subject.id}/${summary.slug}`} subject={subject} topic={summary.topic} slug={summary.slug} />;
}

function TopicView({ subject, topic, slug }: { subject: Subject; topic: string; slug: string }) {
  const navigate = useNavigate();
  const name = useStudentName();
  const { attempts, add } = useAttempts();

  const study: TopicStudy | undefined = useMemo(
    () => studyTopics(subject.id, attempts).find((entry) => entry.topic === topic),
    [subject.id, attempts, topic],
  );

  const [mode, setMode] = useState<StudyMode>('learn');
  const [missedOnly, setMissedOnly] = useState(false);
  // Kept as text so the learner can type freely; clamped to the pool when used.
  const [sizeText, setSizeText] = useState(DEFAULT_SIZE);
  const [session, setSession] = useState<{ mode: StudyMode; questions: Question[]; startedAt: string } | null>(null);

  const missedCount = study?.missedIds.length ?? 0;
  const pool = useMemo(
    () => topicPool(subject.id, topic, QUESTIONS, missedOnly ? (study?.missedIds ?? []) : null),
    [subject.id, topic, missedOnly, study],
  );
  const requested = Number.parseInt(sizeText, 10);
  const size = sessionSize(requested, pool.length);
  const mocksCovered = study ? study.perMock.filter((n) => n > 0).length : 0;

  const start = () => {
    setSession({
      mode,
      questions: shuffle(pool).slice(0, size),
      startedAt: new Date().toISOString(),
    });
  };

  const finish = (questions: Question[], answers: Record<string, number | null>, sessionMode: StudyMode, startedAt: string, startedMs: number) => {
    const attempt = createAttempt({
      mode: sessionMode === 'test' ? 'topic' : 'practice',
      subjects: [subject.id],
      questions,
      answers,
      startedAt,
      durationSeconds: (Date.now() - startedMs) / 1000,
      topic,
    });
    add(attempt);
    navigate(`/results/${attempt.id}`);
  };

  if (session) {
    return (
      <StudySession
        subject={subject}
        topic={topic}
        mode={session.mode}
        questions={session.questions}
        startedAt={session.startedAt}
        onFinish={finish}
      />
    );
  }

  const modeCopy: Record<StudyMode, string> = {
    learn: 'See whether you were right, and the explanation, straight after each question.',
    test: 'Answers stay hidden until you finish. Then you see your score and review every question.',
  };

  return (
    <div className="container stack-lg">
      <PageHeader
        eyebrow={`${subject.name} · Practice`}
        title={topic}
        description={
          name
            ? `${firstName(name)}, answer these questions one at a time, or test yourself to see where you stand.`
            : 'Answer these questions one at a time, or test yourself to see where you stand.'
        }
        actions={
          <Link to={`/study/${subject.id}/${slug}`} className="btn btn--ghost btn--sm">
            <Icon name="arrow-left" size={16} /> Back to lesson
          </Link>
        }
      />

      <section className="card study-overview" aria-label="Topic progress">
        <div className="study-overview__stats">
          <div className="study-stat">
            <span className="study-stat__value">{study?.total ?? 0}</span>
            <span className="study-stat__label small muted">Questions</span>
          </div>
          <div className="study-stat">
            <span className="study-stat__value">
              {study?.answered ?? 0}
              <span className="study-stat__of"> / {study?.total ?? 0}</span>
            </span>
            <span className="study-stat__label small muted">Answered</span>
          </div>
          <div className="study-stat">
            <span className="study-stat__value">{study?.accuracy !== null && study?.accuracy !== undefined ? `${study.accuracy}%` : '—'}</span>
            <span className="study-stat__label small muted">Correct, latest answers</span>
          </div>
          <div className="study-stat">
            <span className={`status-pill status-pill--${study?.status ?? 'new'}`}>{STATUS_LABEL[study?.status ?? 'new']}</span>
            <span className="study-stat__label small muted">Status</span>
          </div>
        </div>
        <ProgressBar
          value={study && study.total > 0 ? (study.answered / study.total) * 100 : 0}
          label="Topic coverage"
        />
        <ul className="mock-coverage list-reset" aria-label="Questions per Gen Mock">
          {Array.from({ length: GEN_MOCK_COUNT }, (_, index) => {
            const count = study?.perMock[index] ?? 0;
            return (
              <li key={index} className={count === 0 ? 'mock-coverage__item is-empty' : 'mock-coverage__item'}>
                Gen Mock {index + 1} <strong>{count}</strong>
              </li>
            );
          })}
        </ul>
        <p className="small muted">
          Covered in {mocksCovered} of {GEN_MOCK_COUNT} Gen Mocks. Your study pool draws from all of them.
        </p>
      </section>

      <section className="card setup" aria-label="Study options">
        <fieldset className="field-group">
          <legend>How do you want to study?</legend>
          <div className="segmented" role="radiogroup" aria-label="Study mode">
            {(['learn', 'test'] as StudyMode[]).map((value) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={mode === value}
                className={mode === value ? 'segmented__btn is-active' : 'segmented__btn'}
                onClick={() => setMode(value)}
              >
                {value === 'learn' ? 'Learn' : 'Test yourself'}
              </button>
            ))}
          </div>
          <p className="small muted">{modeCopy[mode]}</p>
        </fieldset>

        <fieldset className="field-group">
          <legend>Which questions</legend>
          {missedCount > 0 ? (
            <label className="switch">
              <input
                type="checkbox"
                checked={missedOnly}
                onChange={(event) => setMissedOnly(event.target.checked)}
              />
              <span className="switch__track" aria-hidden="true" />
              <span>
                <strong>Only questions I got wrong</strong>
                <span className="muted small block">
                  {missedCount} question{missedCount === 1 ? '' : 's'} where your latest answer was wrong.
                </span>
              </span>
            </label>
          ) : (
            <p className="small muted">No missed questions in this topic yet. Answer some to see them here.</p>
          )}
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
                aria-describedby="study-count-help"
              />
            </label>
          </div>
          <p id="study-count-help" className="small muted">
            {pool.length === 0
              ? 'No questions to study with these options yet.'
              : `You will answer ${size} of the ${pool.length} question${pool.length === 1 ? '' : 's'} available.`}
          </p>
        </fieldset>

        <div className="setup__footer">
          <p className="muted small">Questions are shuffled each time you start. A calculator is available during study.</p>
          <button type="button" className="btn btn--primary btn--lg" onClick={start} disabled={size === 0}>
            <Icon name="play" size={16} />{' '}
            {mode === 'learn' ? 'Start learning' : 'Start test'}
            {size > 0 ? ` · ${size} question${size === 1 ? '' : 's'}` : ''}
          </button>
        </div>
      </section>
    </div>
  );
}

interface StudySessionProps {
  subject: Subject;
  topic: string;
  mode: StudyMode;
  questions: Question[];
  startedAt: string;
  onFinish: (
    questions: Question[],
    answers: Record<string, number | null>,
    mode: StudyMode,
    startedAt: string,
    startedMs: number,
  ) => void;
}

function StudySession({ subject, topic, mode, questions, startedAt, onFinish }: StudySessionProps) {
  const name = useStudentName();
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [index, setIndex] = useState(0);
  // Captured once so the saved duration covers the whole session.
  const [startedMs] = useState(() => Date.now());

  const learning = mode === 'learn';
  const current = questions[index];
  const selected = current ? (answers[current.id] ?? null) : null;
  const locked = learning && selected !== null;
  const answeredCount = Object.values(answers).filter((value) => value !== null && value !== undefined).length;
  const isLast = index === questions.length - 1;

  const select = (option: number) => {
    if (!current) return;
    if (learning && (answers[current.id] ?? null) !== null) return;
    setAnswers((prev) => ({ ...prev, [current.id]: option }));
  };

  const move = (delta: number) => setIndex((prev) => Math.min(questions.length - 1, Math.max(0, prev + delta)));

  useKeyboardShortcuts({ onSelect: select, onNext: () => move(1), onPrevious: () => move(-1) }, true);

  const finish = () => onFinish(questions, answers, mode, startedAt, startedMs);

  return (
    <div className="container session stack-lg">
      <div className="session__bar">
        <div className="session__progress">
          <span className="small muted">
            {subject.name} · {topic} · {answeredCount} of {questions.length} answered
          </span>
          <ProgressBar value={(answeredCount / questions.length) * 100} label="Session progress" />
        </div>
        <button type="button" className="btn btn--ghost btn--sm" onClick={finish}>
          End &amp; see results
        </button>
      </div>

      {!learning && (
        <p className="callout" role="note">
          <Icon name="info" size={16} />
          <span>Test mode. Answers and explanations appear when you finish.</span>
        </p>
      )}

      {current && (
        <QuestionCard
          key={current.id}
          question={current}
          position={index}
          total={questions.length}
          selected={selected}
          onSelect={select}
          revealAnswer={learning}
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
            Finish {learning ? 'session' : 'test'} <Icon name="check" size={16} />
          </button>
        ) : (
          <button type="button" className="btn btn--primary" onClick={() => move(1)}>
            Next <Icon name="arrow-right" size={16} />
          </button>
        )}
      </nav>

      <p className="small muted">
        {name ? `${firstName(name)}, you` : 'You'} are {learning ? 'studying' : 'testing yourself on'} {topic}. Your score is
        saved to this browser when you finish.
      </p>

      <Calculator />
    </div>
  );
}
