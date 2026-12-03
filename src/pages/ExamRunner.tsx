import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Brand } from '../components/Brand';
import { Calculator } from '../components/Calculator';
import { Icon } from '../components/Icon';
import { QuestionCard } from '../components/QuestionCard';
import { ProgressBar } from '../components/ui';
import { getSubject } from '../data/subjects';
import { useAttempts } from '../hooks/useAttemptStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { useNow } from '../hooks/useNow';
import { createAttempt } from '../lib/attempts';
import { findQuestions } from '../lib/progress';
import { firstName, useStudentName } from '../lib/profile';
import { formatDuration } from '../lib/scoring';
import { clearMockDraft, loadMockDraft, saveMockDraft, type MockDraft } from '../lib/storage';
import type { Question } from '../types';

/**
 * Full-screen mock exam. The countdown is derived from `endsAt`, so reloading
 * the page or a throttled background tab never shifts the clock.
 */
export default function ExamRunner() {
  useDocumentTitle('Mock exam in progress');
  const navigate = useNavigate();
  const { add } = useAttempts();
  const name = useStudentName();

  const [draft, setDraft] = useState<MockDraft | null>(() => loadMockDraft());
  const [confirming, setConfirming] = useState(false);
  const submittedRef = useRef(false);

  const questions: Question[] = useMemo(() => (draft ? findQuestions(draft.questionIds) : []), [draft]);
  const now = useNow(1000, draft !== null);
  const remainingSeconds = draft ? Math.max(0, Math.round((draft.endsAt - now) / 1000)) : 0;

  const persist = useCallback((next: MockDraft) => {
    saveMockDraft(next);
    setDraft(next);
  }, []);

  const submit = useCallback(() => {
    if (!draft || submittedRef.current) return;
    submittedRef.current = true;
    const elapsed = (Date.now() - new Date(draft.startedAt).getTime()) / 1000;
    const attempt = createAttempt({
      mode: 'mock',
      subjects: draft.subjects,
      questions,
      answers: draft.answers,
      startedAt: draft.startedAt,
      durationSeconds: elapsed,
    });
    add(attempt);
    clearMockDraft();
    navigate(`/results/${attempt.id}`, { replace: true });
  }, [draft, questions, add, navigate]);

  // Auto-submit when time runs out.
  useEffect(() => {
    if (draft && remainingSeconds === 0 && now >= draft.endsAt) submit();
  }, [draft, remainingSeconds, now, submit]);

  // Warn before the tab is closed mid-exam.
  useEffect(() => {
    if (!draft) return undefined;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [draft]);

  const current = draft ? questions[draft.currentIndex] : undefined;
  const selected = current && draft ? (draft.answers[current.id] ?? null) : null;

  const select = (option: number) => {
    if (!draft || !current) return;
    persist({ ...draft, answers: { ...draft.answers, [current.id]: option } });
  };

  const move = (delta: number) => {
    if (!draft) return;
    const next = draft.currentIndex + delta;
    if (next < 0 || next >= questions.length) return;
    persist({ ...draft, currentIndex: next });
  };

  const toggleFlag = () => {
    if (!draft || !current) return;
    const flagged = draft.flagged.includes(current.id)
      ? draft.flagged.filter((id) => id !== current.id)
      : [...draft.flagged, current.id];
    persist({ ...draft, flagged });
  };

  useKeyboardShortcuts(
    {
      onSelect: select,
      onNext: () => move(1),
      onPrevious: () => move(-1),
      onFlag: toggleFlag,
    },
    draft !== null && !confirming,
  );

  if (!draft) {
    return <Navigate to="/exam" replace />;
  }

  const answeredCount = Object.values(draft.answers).filter((v) => v !== null && v !== undefined).length;
  const unansweredCount = questions.length - answeredCount;
  const flaggedCount = draft.flagged.length;
  const timerTone = remainingSeconds <= 300 ? 'is-danger' : remainingSeconds <= 900 ? 'is-warning' : '';
  const subjectNames = draft.subjects.map((id) => getSubject(id)?.name ?? id).join(' · ');

  // Group the navigator by subject while keeping the global question number.
  const groups = draft.subjects.map((subjectId) => ({
    subjectId,
    name: getSubject(subjectId)?.name ?? subjectId,
    items: questions
      .map((question, index) => ({ question, index }))
      .filter((item) => item.question.subject === subjectId),
  }));

  return (
    <div className="exam">
      <header className="exam__top">
        <Brand compact />
        <div className="exam__title">
          <span className="small muted">{name ? `${firstName(name)}’s mock exam` : 'Mock exam'}</span>
          <span>{subjectNames}</span>
        </div>
        <div className={`exam__timer ${timerTone}`} role="timer" aria-label="Time remaining">
          <Icon name="timer" size={18} />
          <span>{formatDuration(remainingSeconds)}</span>
        </div>
        <button type="button" className="btn btn--primary" onClick={() => setConfirming(true)}>
          Submit
        </button>
      </header>

      <ProgressBar value={(answeredCount / Math.max(1, questions.length)) * 100} label="Answered questions" />

      <div className="exam__body">
        <aside className="exam__nav card" aria-label="Question navigator">
          <div className="exam__nav-stats small">
            <span>
              <strong>{answeredCount}</strong> answered
            </span>
            <span>
              <strong>{flaggedCount}</strong> flagged
            </span>
            <span>
              <strong>{unansweredCount}</strong> left
            </span>
          </div>

          {groups.map((group) => (
            <div key={group.subjectId} className="exam__nav-group">
              <p className="eyebrow">{group.name}</p>
              <div className="exam__grid">
                {group.items.map(({ question, index }) => {
                  const isCurrent = index === draft.currentIndex;
                  const isAnswered = draft.answers[question.id] !== undefined && draft.answers[question.id] !== null;
                  const isFlagged = draft.flagged.includes(question.id);
                  const classes = ['qbtn'];
                  if (isCurrent) classes.push('is-current');
                  if (isAnswered) classes.push('is-answered');
                  if (isFlagged) classes.push('is-flagged');
                  return (
                    <button
                      key={question.id}
                      type="button"
                      className={classes.join(' ')}
                      aria-current={isCurrent ? 'step' : undefined}
                      aria-label={`Question ${index + 1}${isAnswered ? ', answered' : ', unanswered'}${isFlagged ? ', flagged' : ''}`}
                      onClick={() => persist({ ...draft, currentIndex: index })}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <p className="small muted kbd-hint">Keys: 1–4 or A–D · ← → move · F flag</p>
        </aside>

        <section className="exam__main">
          {current && (
            <QuestionCard
              key={current.id}
              question={current}
              position={draft.currentIndex}
              total={questions.length}
              selected={selected}
              onSelect={select}
              revealAnswer={false}
            />
          )}

          <div className="exam__controls">
            <button type="button" className="btn btn--ghost" onClick={() => move(-1)} disabled={draft.currentIndex === 0}>
              <Icon name="arrow-left" size={16} /> Previous
            </button>
            <button
              type="button"
              className={current && draft.flagged.includes(current.id) ? 'btn btn--flag is-on' : 'btn btn--flag'}
              aria-pressed={current ? draft.flagged.includes(current.id) : false}
              onClick={toggleFlag}
            >
              <Icon name="flag" size={16} /> Flag for review
            </button>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => move(1)}
              disabled={draft.currentIndex >= questions.length - 1}
            >
              Next <Icon name="arrow-right" size={16} />
            </button>
          </div>
        </section>
      </div>

      <Calculator />

      {confirming && (
        <div className="modal-backdrop" role="presentation">
          <div className="modal card" role="dialog" aria-modal="true" aria-labelledby="submit-title">
            <h2 id="submit-title" className="modal__title">
              Submit your exam?
            </h2>
            <p className="muted">
              {unansweredCount > 0
                ? `You have ${unansweredCount} unanswered question${unansweredCount === 1 ? '' : 's'}. Unanswered questions score zero, as there is no negative marking.`
                : 'All questions are answered.'}
              {flaggedCount > 0 && ` ${flaggedCount} question${flaggedCount === 1 ? ' is' : 's are'} flagged.`}
            </p>
            <div className="modal__actions">
              <button type="button" className="btn btn--ghost" onClick={() => setConfirming(false)} autoFocus>
                Keep working
              </button>
              <button type="button" className="btn btn--primary" onClick={submit}>
                Submit now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
