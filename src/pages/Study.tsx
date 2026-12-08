import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { PageHeader, ProgressBar } from '../components/ui';
import { QUESTIONS } from '../data/questions';
import { SUBJECTS } from '../data/subjects';
import { useAttempts } from '../hooks/useAttemptStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { STATUS_LABEL, studyTopics, type TopicStatus, type TopicStudy } from '../lib/study';
import type { Subject } from '../types';

const TONE: Record<TopicStatus, 'primary' | 'danger' | 'success' | 'warning'> = {
  new: 'primary',
  'needs-work': 'danger',
  building: 'warning',
  strong: 'success',
};

export default function Study() {
  useDocumentTitle('Study by topic');
  const { attempts } = useAttempts();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');

  const requested = params.get('subject');
  const subjectFilter = requested && SUBJECTS.some((subject) => subject.id === requested) ? requested : 'all';

  const groups = useMemo(
    () => SUBJECTS.map((subject) => ({ subject, topics: studyTopics(subject.id, attempts) })),
    [attempts],
  );

  const everyTopic = groups.flatMap((group) => group.topics);
  const started = everyTopic.filter((topic) => topic.answered > 0).length;
  const strong = everyTopic.filter((topic) => topic.status === 'strong').length;
  const needsWork = everyTopic.filter((topic) => topic.status === 'needs-work').length;

  const needle = query.trim().toLowerCase();
  const visible = groups
    .filter((group) => subjectFilter === 'all' || group.subject.id === subjectFilter)
    .map((group) => ({
      ...group,
      topics: group.topics.filter((topic) => needle === '' || topic.topic.toLowerCase().includes(needle)),
    }))
    .filter((group) => group.topics.length > 0);

  const chooseSubject = (id: string) => {
    const next = new URLSearchParams(params);
    if (id === 'all') next.delete('subject');
    else next.set('subject', id);
    setParams(next, { replace: true });
  };

  return (
    <div className="container stack-lg">
      <PageHeader
        eyebrow="Study"
        title="Study by topic"
        description={`Pick a topic and work through its questions from all five Gen Mocks. Your mastery updates each time you answer. ${QUESTIONS.length} questions in total.`}
        actions={
          <Link to="/subjects" className="btn btn--ghost">
            Practise by Gen Mock <Icon name="arrow-right" size={16} />
          </Link>
        }
      />

      <section className="card study-summary" aria-label="Your topic progress">
        <Stat label="Topics" value={everyTopic.length} />
        <Stat label="Started" value={started} />
        <Stat label="Strong" value={strong} />
        <Stat label="Needs work" value={needsWork} />
      </section>

      <div className="study-controls">
        <div className="chip-picker" role="group" aria-label="Filter by subject">
          {[{ id: 'all', name: 'All subjects' }, ...SUBJECTS.map((s) => ({ id: s.id, name: s.name }))].map((option) => (
            <button
              key={option.id}
              type="button"
              className={subjectFilter === option.id ? 'chip-option is-active' : 'chip-option'}
              aria-pressed={subjectFilter === option.id}
              onClick={() => chooseSubject(option.id)}
            >
              {option.name}
            </button>
          ))}
        </div>
        <label className="study-search">
          <span className="sr-only">Search topics</span>
          <Icon name="target" size={16} />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search topics"
          />
        </label>
      </div>

      {visible.length === 0 ? (
        <section className="card study-empty">
          <h2 className="section-title">No topics match “{query.trim()}”</h2>
          <p className="muted">Try a shorter word, or clear the search to see every topic.</p>
          <button type="button" className="btn btn--ghost" onClick={() => setQuery('')}>
            Clear search
          </button>
        </section>
      ) : (
        visible.map((group) => (
          <SubjectTopics key={group.subject.id} subject={group.subject} topics={group.topics} />
        ))
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="study-stat">
      <span className="study-stat__value">{value}</span>
      <span className="study-stat__label small muted">{label}</span>
    </div>
  );
}

function SubjectTopics({ subject, topics }: { subject: Subject; topics: TopicStudy[] }) {
  const questionCount = topics.reduce((sum, topic) => sum + topic.total, 0);
  return (
    <section className="stack-md" aria-labelledby={`subject-${subject.id}`}>
      <div className="study-subject-head">
        <h2 id={`subject-${subject.id}`} className="section-title">
          {subject.name}
        </h2>
        <span className="small muted">
          {topics.length} topic{topics.length === 1 ? '' : 's'} · {questionCount} questions
        </span>
      </div>
      <ul className="topic-grid list-reset">
        {topics.map((topic) => (
          <li key={topic.slug}>
            <Link to={`/study/${subject.id}/${topic.slug}`} className={`topic-card topic-card--${topic.status}`}>
              <span className="topic-card__head">
                <span className="topic-card__name">{topic.topic}</span>
                <span className={`status-pill status-pill--${topic.status}`}>{STATUS_LABEL[topic.status]}</span>
              </span>
              <span className="small muted">
                {topic.total} question{topic.total === 1 ? '' : 's'} · in {topic.perMock.filter((n) => n > 0).length} of 5
                Gen Mocks
              </span>
              {topic.accuracy !== null ? (
                <ProgressBar value={topic.accuracy} label={`${topic.topic} accuracy`} tone={TONE[topic.status]} />
              ) : (
                <span className="small muted">Not started yet</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
