import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { QuestionCard } from '../components/QuestionCard';
import { EmptyState, PageHeader, ProgressBar, ScoreRing } from '../components/ui';
import { getSubject } from '../data/subjects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { sessionLabel } from '../lib/attempts';
import { findQuestions, isCurrentAttempt } from '../lib/progress';
import { firstName, useStudentName } from '../lib/profile';
import { estimateSubjectScore, estimateTotal, formatDuration, scoreAnswers, type SubjectScore } from '../lib/scoring';
import { getAttempt } from '../lib/storage';
import { topicSlug } from '../lib/study';
import type { Attempt, Question } from '../types';

type ReviewFilter = 'all' | 'incorrect' | 'skipped' | 'correct';

export default function Results() {
  const { attemptId } = useParams();
  const attempt = useMemo(() => (attemptId ? getAttempt(attemptId) : undefined), [attemptId]);
  useDocumentTitle(attempt ? 'Results' : 'Results not found');

  if (!attempt) {
    return (
      <div className="container">
        <EmptyState
          icon="alert"
          title="This result is not available"
          description="It may have been cleared from this browser, or the link is incorrect."
          action={{ label: 'Start a new session', to: '/subjects' }}
        />
      </div>
    );
  }

  if (!isCurrentAttempt(attempt)) {
    return (
      <div className="container">
        <EmptyState
          icon="alert"
          title="This session used earlier questions"
          description="The question bank has been rebuilt since this session, so its answers can no longer be reviewed accurately."
          action={{ label: 'Start a new session', to: '/subjects' }}
        />
      </div>
    );
  }

  return <ResultsView attempt={attempt} />;
}

function headlineFor(percent: number, name: string | null): string {
  const who = name ? `, ${firstName(name)}` : '';
  if (percent >= 70) return `Strong result${who}`;
  if (percent >= 50) return `Good progress${who}`;
  return `Keep going${who}`;
}

function ResultsView({ attempt }: { attempt: Attempt }) {
  const name = useStudentName();
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const isMock = attempt.mode === 'mock';

  const questions: Question[] = useMemo(() => findQuestions(attempt.questionIds), [attempt]);
  const result = useMemo(() => scoreAnswers(questions, attempt.answers), [questions, attempt]);
  const answerById = useMemo(() => new Map(attempt.answers.map((a) => [a.questionId, a.selected])), [attempt]);

  const jambTotal = isMock
    ? estimateTotal(result.bySubject.map((s) => ({ subject: s.subject, correct: s.correct })))
    : null;
  const subjectRows = result.bySubject.map((entry) => ({
    ...entry,
    estimate: estimateSubjectScore(entry.subject, entry.correct),
  }));

  const missingCount = attempt.questionIds.length - questions.length;
  const weakTopics = result.byTopic.filter((t) => t.total > 0 && t.percent < 60).slice(0, 4);
  const weakestSubject = [...result.bySubject].sort((a, b) => a.percent - b.percent)[0];

  const reviewItems = questions.map((question, index) => {
    const selected = answerById.get(question.id) ?? null;
    const status: Exclude<ReviewFilter, 'all'> =
      selected === null ? 'skipped' : selected === question.answerIndex ? 'correct' : 'incorrect';
    return { question, index, selected, status };
  });
  const visibleItems = reviewItems.filter((item) => filter === 'all' || item.status === filter);

  const counts = {
    all: reviewItems.length,
    incorrect: reviewItems.filter((i) => i.status === 'incorrect').length,
    skipped: reviewItems.filter((i) => i.status === 'skipped').length,
    correct: reviewItems.filter((i) => i.status === 'correct').length,
  };

  const modeLabel = sessionLabel(attempt);
  const topicHref = attempt.topic ? `/study/${attempt.subjects[0]}/${topicSlug(attempt.topic)}` : null;
  const subjectNames = attempt.subjects.map((id) => getSubject(id)?.name ?? id).join(' · ');
  const headline = isMock ? `Your estimated JAMB score${name ? `, ${firstName(name)}` : ''}` : headlineFor(result.percent, name);

  return (
    <div className="container stack-xl">
      <PageHeader
        eyebrow={modeLabel}
        title={headline}
        description={`${subjectNames} · ${new Date(attempt.finishedAt).toLocaleString(undefined, {
          dateStyle: 'medium',
          timeStyle: 'short',
        })}`}
        actions={
          <div className="results-actions">
            {topicHref && attempt.topic && (
              <Link to={topicHref} className="btn btn--ghost">
                Study {attempt.topic} <Icon name="arrow-right" size={16} />
              </Link>
            )}
            <Link to={isMock ? '/exam' : '/subjects'} className="btn btn--ghost">
              {isMock ? 'New mock exam' : 'Practise more'} <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        }
      />

      <section className="results-hero card">
        {isMock && jambTotal !== null ? (
          <div className="estimate" aria-label={`Estimated total ${jambTotal} out of 400`}>
            <span className="small muted">Estimated total</span>
            <strong className="estimate__value">{jambTotal}</strong>
            <span className="small muted">out of 400</span>
          </div>
        ) : (
          <ScoreRing percent={result.percent} />
        )}
        <div className="results-hero__stats">
          <div>
            <span className="small muted">Correct</span>
            <strong>
              {result.correct} / {result.total}
            </strong>
          </div>
          <div>
            <span className="small muted">Answered</span>
            <strong>{result.attempted}</strong>
          </div>
          <div>
            <span className="small muted">Time taken</span>
            <strong>{formatDuration(attempt.durationSeconds)}</strong>
          </div>
          {weakestSubject && (
            <div>
              <span className="small muted">Weakest subject</span>
              <strong>{getSubject(weakestSubject.subject)?.name}</strong>
            </div>
          )}
          {isMock && (
            <p className="small muted results-hero__note">
              This is an estimate using JAMB’s published proportions. There is no negative marking. Your official
              result from JAMB is final.
            </p>
          )}
          {missingCount > 0 && (
            <p className="small muted results-hero__note">
              {missingCount} question{missingCount === 1 ? ' is' : 's are'} no longer in the bank and were not scored.
            </p>
          )}
        </div>
      </section>

      <div className="results-grid">
        <section className="card" aria-labelledby="by-subject">
          <h2 id="by-subject" className="section-title">
            By subject
          </h2>
          <ul className="stack-md list-reset">
            {subjectRows.map((entry) => (
              <li key={entry.subject}>
                <SubjectLine entry={entry} isMock={isMock} />
              </li>
            ))}
          </ul>
        </section>

        <section className="card" aria-labelledby="focus">
          <h2 id="focus" className="section-title">
            Focus next
          </h2>
          {weakTopics.length === 0 ? (
            <p className="muted">No weak topics in this session. Keep your momentum with another practice session.</p>
          ) : (
            <ul className="stack-sm list-reset">
              {weakTopics.map((topic) => (
                <li key={`${topic.subject}-${topic.topic}`} className="focus-item">
                  <span className="focus-item__icon">
                    <Icon name="target" size={16} />
                  </span>
                  <span className="focus-item__text">
                    <strong>{topic.topic}</strong>
                    <span className="small muted block">
                      {getSubject(topic.subject)?.name} · {topic.percent}% correct
                    </span>
                  </span>
                  <Link to={`/study/${topic.subject}/${topicSlug(topic.topic)}`} className="link-arrow small">
                    Study topic
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section aria-labelledby="review-title" className="stack-md">
        <div className="row-between wrap gap-md">
          <h2 id="review-title" className="section-title">
            Review your answers
          </h2>
          <div className="segmented" role="radiogroup" aria-label="Filter review">
            {(['all', 'incorrect', 'skipped', 'correct'] as ReviewFilter[]).map((value) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={filter === value}
                className={filter === value ? 'segmented__btn is-active' : 'segmented__btn'}
                onClick={() => setFilter(value)}
              >
                {value === 'all' ? 'All' : value.charAt(0).toUpperCase() + value.slice(1)}{' '}
                <span className="segmented__count">{counts[value]}</span>
              </button>
            ))}
          </div>
        </div>

        {visibleItems.length === 0 ? (
          <EmptyState title="Nothing in this group" description="Try another filter to review more questions." />
        ) : (
          <div className="stack-lg">
            {visibleItems.map((item) => (
              <div key={item.question.id} className="review-item">
                <QuestionCard
                  question={item.question}
                  position={item.index}
                  total={questions.length}
                  selected={item.selected}
                  onSelect={() => undefined}
                  revealAnswer
                  disabled
                />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function SubjectLine({ entry, isMock }: { entry: SubjectScore & { estimate: number }; isMock: boolean }) {
  const name = getSubject(entry.subject)?.name ?? entry.subject;
  const tone = entry.percent >= 60 ? 'success' : entry.percent >= 40 ? 'warning' : 'danger';
  return (
    <>
      <div className="row-between small">
        <span>{name}</span>
        <span className="muted">
          {entry.correct}/{entry.total} · {entry.percent}%
          {isMock && <> · est. {Math.round(entry.estimate)}/100</>}
        </span>
      </div>
      <ProgressBar value={entry.percent} label={`${name} score`} tone={tone} />
    </>
  );
}
