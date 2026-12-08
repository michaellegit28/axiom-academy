import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { WorkedExample } from '../components/WorkedExample';
import { EmptyState } from '../components/ui';
import { QUESTIONS } from '../data/questions';
import { lessonFor } from '../data/lessons';
import { getSubject } from '../data/subjects';
import { useAttempts } from '../hooks/useAttemptStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { workedExamples } from '../lib/examples';
import { lessonDocument, lessonFileName, downloadFile } from '../lib/notes';
import { STATUS_LABEL, findTopic, studyTopics } from '../lib/study';
import type { Subject } from '../types';

/**
 * The lesson comes first: key ideas, rules, common mistakes, then worked
 * examples. Practice is a separate step, reached from the end of the lesson.
 */
export default function TopicLesson() {
  const { subjectId, topicSlug } = useParams();
  const subject = getSubject(subjectId ?? '');
  const summary = subject ? findTopic(subject.id, topicSlug ?? '') : undefined;
  const lesson = subject && summary ? lessonFor(subject.id, summary.topic) : undefined;

  useDocumentTitle(summary && subject ? `${summary.topic} · ${subject.name}` : 'Lesson');

  if (!subject || !summary || !lesson) {
    return (
      <div className="container">
        <EmptyState
          icon="alert"
          title="We could not find that lesson"
          description="Choose a topic from the study list to start."
          action={{ label: 'Study by topic', to: '/study' }}
        />
      </div>
    );
  }

  return <LessonView key={`${subject.id}/${summary.slug}`} subject={subject} topicSlug={summary.slug} topic={summary.topic} />;
}

function LessonView({ subject, topicSlug, topic }: { subject: Subject; topicSlug: string; topic: string }) {
  const { attempts } = useAttempts();
  const lesson = lessonFor(subject.id, topic);
  const study = useMemo(
    () => studyTopics(subject.id, attempts).find((entry) => entry.topic === topic),
    [subject.id, attempts, topic],
  );
  const examples = useMemo(() => workedExamples(subject.id, topic, QUESTIONS), [subject.id, topic]);

  if (!lesson) return null;

  const download = () => {
    downloadFile(lessonFileName(subject.id, topic), lessonDocument(subject, { lesson, examples }));
  };

  const practiceTo = `/study/${subject.id}/${topicSlug}/practise`;
  const record =
    study && study.answered > 0
      ? `${STATUS_LABEL[study.status]} · ${study.accuracy}% correct on ${study.answered} answered`
      : 'Not started';

  return (
    <div className="container lesson">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/study">Study</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/study?subject=${subject.id}`}>{subject.name}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{topic}</span>
      </nav>

      <header className="lesson-head">
        <p className="eyebrow">{subject.name} · Lesson</p>
        <h1 className="lesson-head__title">{topic}</h1>
        <p className="lesson-head__lead">{lesson.summary}</p>
        <div className="lesson-head__actions">
          <Link to={practiceTo} className="btn btn--primary">
            Practise this topic <Icon name="arrow-right" size={16} />
          </Link>
          <button type="button" className="btn btn--ghost" onClick={download}>
            <Icon name="download" size={16} /> Download lesson
          </button>
        </div>
        <p className="lesson-head__record small muted">Your record: {record}</p>
      </header>

      <div className="lesson-layout">
        <nav className="lesson-toc" aria-label="On this page">
          <p className="lesson-toc__title">In this lesson</p>
          <ol>
            <li>
              <a href="#ideas">Key ideas</a>
            </li>
            <li>
              <a href="#method">How to solve it</a>
            </li>
            <li>
              <a href="#rules">Rules to remember</a>
            </li>
            <li>
              <a href="#mistakes">Common mistakes</a>
            </li>
            <li>
              <a href="#examples">Worked examples</a>
            </li>
            <li>
              <a href="#practise">Practise</a>
            </li>
          </ol>
        </nav>

        <div className="lesson-body">
          <aside className="lesson-plain" aria-label="The idea in plain words">
            <p className="lesson-plain__label">The idea in plain words</p>
            <p>{lesson.intuition}</p>
          </aside>

          <section id="ideas" className="lesson-section">
            <h2>Key ideas</h2>
            {lesson.concepts.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </section>

          <section id="method" className="lesson-section">
            <h2>How to solve it</h2>
            <ol className="method-list">
              {lesson.method.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </section>

          <section id="rules" className="lesson-section">
            <h2>Rules to remember</h2>
            <ul className="rules-list">
              {lesson.facts.map((fact, index) => (
                <li key={index}>{fact}</li>
              ))}
            </ul>
          </section>

          <section id="mistakes" className="lesson-section">
            <h2>Common mistakes</h2>
            <ul className="mistake-list">
              {lesson.pitfalls.map((pitfall, index) => (
                <li key={index}>{pitfall}</li>
              ))}
            </ul>
          </section>

          <section id="examples" className="lesson-section">
            <h2>Worked examples</h2>
            <p className="muted">Solve each problem yourself first. Then open the working to check your method.</p>
            {examples.length > 0 ? (
              examples.map((question, index) => <WorkedExample key={question.id} question={question} number={index + 1} />)
            ) : (
              <p className="muted">No worked examples are available for this topic yet.</p>
            )}
          </section>

          <section id="practise" className="lesson-section lesson-practise">
            <h2>Practise</h2>
            <p>
              This topic has {findTopic(subject.id, topicSlug)?.total ?? 0} questions drawn from all five Gen Mocks. Answer,
              check each one, and test yourself when you are ready.
            </p>
            <Link to={practiceTo} className="btn btn--primary">
              Start practice <Icon name="arrow-right" size={16} />
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
