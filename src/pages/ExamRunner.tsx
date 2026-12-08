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
import type { Question, SubjectId } from '../types';

/**
 * Full-screen mock exam, laid out like the JAMB CBT. Subjects are tabs, and each
 * subject is numbered from 1 (1–60 for English, 1–40 for the electives). The
 * countdown is derived from `endsAt`, so reloading the page or a throttled
 * background tab never shifts the clock.
 */
export default function ExamRunner() {
  useDocumentTitle('Mock exam in progress');
  const navigate = useNavigate();
  const { add } = useAttempts();
  const name = useStudentName();

  const [draft, setDraft] = useState<MockDraft | null>(() => loadMockDraft());
  const [confirming, setConfirming] = useState(false);
  const [navOpen, setNavOpen] = useState(true);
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

  const currentIndex = draft?.currentIndex ?? 0;
  const current = draft ? questions[currentIndex] : undefined;
  const selected = current && draft ? (draft.answers[current.id] ?? null) : null;

  // The subject of the question on screen is the active tab. Its questions are
  // the global indices that belong to that subject, in paper order.
  const activeSubjectId: SubjectId | undefined = current?.subject ?? draft?.subjects[0];
  const subjectIndices = activeSubjectId
    ? questions.flatMap((question, index) => (question.subject === activeSubjectId ? [index] : []))
    : [];
  const localPosition = Math.max(0, subjectIndices.indexOf(currentIndex));

  const select = (option: number) => {
    if (!draft || !current) return;
    persist({ ...draft, answers: { ...draft.answers, [current.id]: option } });
  };

  // Moves only within the active subject, as in the JAMB CBT.
  const move = (delta: number) => {
    if (!draft) return;
    const target = subjectIndices[subjectIndices.indexOf(draft.currentIndex) + delta];
    if (target === undefined) return;
    persist({ ...draft, currentIndex: target });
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

  const isAnswered = (questionId: string) => draft.answers[questionId] !== undefined && draft.answers[questionId] !== null;
  const answeredCount = questions.filter((question) => isAnswered(question.id)).length;
  const unansweredCount = questions.length - answeredCount;
  const flaggedCount = draft.flagged.length;
  const timerTone = remainingSeconds <= 300 ? 'is-danger' : remainingSeconds <= 900 ? 'is-warning' : '';
  const answeredInSubject = subjectIndices.filter((index) => {
    const question = questions[index];
    return question !== undefined && isAnswered(question.id);
  }).length;

  const subjectStats = (subjectId: SubjectId) => {
    const items = questions.filter((question) => question.subject === subjectId);
    return { total: items.length, answered: items.filter((question) => isAnswered(question.id)).length };
  };

  const openSubject = (subjectId: SubjectId) => {
    const first = questions.findIndex((question) => question.subject === subjectId);
    if (first >= 0) persist({ ...draft, currentIndex: first });
  };

  return (
    <div className="exam">
      <header className="exam__top">
        <Brand compact />
        <div className="exam__title">
          <span className="small muted">{name ? `${firstName(name)}’s mock exam` : 'Mock exam'}</span>
        </div>
        <div className={`exam__timer ${timerTone}`} role="timer" aria-label="Time remaining">
          <Icon name="timer" size={18} />
          <span>{formatDuration(remainingSeconds)}</span>
        </div>
        <button type="button" className="btn btn--primary" onClick={() => setConfirming(true)}>
          Submit
        </button>
      </header>

      <nav className="exam__subjects" aria-label="Subjects">
        {draft.subjects.map((subjectId) => {
          const stats = subjectStats(subjectId);
          const active = subjectId === activeSubjectId;
          return (
            <button
              key={subjectId}
              type="button"
              className="exam__subject"
              aria-pressed={active}
              onClick={() => openSubject(subjectId)}
            >
              <span>
                {getSubject(subjectId)?.name ?? subjectId}
                {subjectId === 'english' ? ` · Set ${draft.englishSet}` : ''}
              </span>
              <span className="exam__subject-count">
                {stats.answered}/{stats.total}
              </span>
            </button>
          );
        })}
      </nav>

      <ProgressBar value={(answeredCount / Math.max(1, questions.length)) * 100} label="Answered questions" />

      <div className="exam__body">
        <aside className="exam__nav card" aria-label="Question navigator">
          <div className="exam__nav-head">
            <span className="exam__nav-title">
              <Icon name="grid" size={16} /> Question navigator
            </span>
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              aria-expanded={navOpen}
              aria-controls="exam-navigator"
              onClick={() => setNavOpen((open) => !open)}
            >
              {navOpen ? 'Hide' : 'Show'}
            </button>
          </div>

          {navOpen && (
            <div id="exam-navigator">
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

              <div className="exam__grid">
                {subjectIndices.map((index, position) => {
                  const question = questions[index];
                  if (!question) return null;
                  const isCurrent = index === draft.currentIndex;
                  const answered = isAnswered(question.id);
                  const flagged = draft.flagged.includes(question.id);
                  const classes = ['qbtn'];
                  if (isCurrent) classes.push('is-current');
                  if (answered) classes.push('is-answered');
                  if (flagged) classes.push('is-flagged');
                  return (
                    <button
                      key={question.id}
                      type="button"
                      className={classes.join(' ')}
                      aria-current={isCurrent ? 'step' : undefined}
                      aria-label={`Question ${position + 1} of ${subjectIndices.length}${answered ? ', answered' : ', unanswered'}${flagged ? ', flagged' : ''}`}
                      onClick={() => persist({ ...draft, currentIndex: index })}
                    >
                      {position + 1}
                    </button>
                  );
                })}
              </div>

              <p className="small muted kbd-hint">Keys: 1–4 or A–D · ← → move · F flag</p>
            </div>
          )}
        </aside>

        <section className="exam__main">
          <div className="exam__status">
            <span className="small">
              <strong>Question {localPosition + 1}</strong> of {subjectIndices.length}
              {current && <span className="muted"> · {current.topic}</span>}
            </span>
            <span className="small muted">{answeredInSubject} answered</span>
          </div>

          {current && (
            <QuestionCard
              key={current.id}
              question={current}
              position={localPosition}
              total={subjectIndices.length}
              selected={selected}
              onSelect={select}
              revealAnswer={false}
              showMeta={false}
            />
          )}

          <div className="exam__controls">
            <button type="button" className="btn btn--ghost" onClick={() => move(-1)} disabled={localPosition === 0}>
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
              disabled={localPosition >= subjectIndices.length - 1}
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
