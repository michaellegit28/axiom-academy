import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { PageHeader } from '../components/ui';
import { QUESTIONS } from '../data/questions';
import { GEN_MOCK_COUNT } from '../data/blueprint';
import { SUBJECTS } from '../data/subjects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { topicSlug } from '../lib/study';
import type { Subject } from '../types';

function topicsFor(subject: Subject): string[] {
  return [...new Set(QUESTIONS.filter((q) => q.subject === subject.id).map((q) => q.topic))];
}

export default function Subjects() {
  useDocumentTitle('Subjects');

  return (
    <div className="container stack-lg">
      <PageHeader
        eyebrow="Practice"
        title="Choose a subject"
        description="English is compulsory for UTME. Practise any subject on its own, or combine them in a timed mock."
        actions={
          <Link to="/exam" className="btn btn--ghost">
            Build a mock exam <Icon name="arrow-right" size={16} />
          </Link>
        }
      />

      <div className="subject-grid">
        {SUBJECTS.map((subject) => {
          const count = QUESTIONS.filter((q) => q.subject === subject.id).length;
          const topics = topicsFor(subject);
          return (
            <article key={subject.id} className={`card subject-card accent-${subject.accent}`}>
              <div className="subject-card__top">
                <span className="subject-card__dot" aria-hidden="true" />
                {subject.compulsory && <span className="badge">Compulsory</span>}
              </div>
              <h2 className="subject-card__title">{subject.name}</h2>
              <p className="muted">{subject.tagline}</p>
              <ul className="chip-list" aria-label={`${subject.name} topics`}>
                {topics.map((topic) => (
                  <li key={topic}>
                    <Link to={`/study/${subject.id}/${topicSlug(topic)}`} className="chip chip--link">
                      {topic}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="subject-card__footer">
                <span className="small muted">
                  {GEN_MOCK_COUNT} Gen Mocks · {count} questions
                </span>
                <div className="subject-card__actions">
                  <Link to={`/study?subject=${subject.id}`} className="btn btn--ghost btn--sm">
                    Study topics
                  </Link>
                  <Link to={`/practice/${subject.id}`} className="btn btn--primary btn--sm">
                    Practise <Icon name="arrow-right" size={14} />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <section className="card stack" aria-labelledby="dbe-heading">
        <div className="stack-sm">
          <h2 id="dbe-heading" className="subject-card__title">DBE NSC Mathematics</h2>
          <p className="muted">
            Original problems in the style of the National Senior Certificate Mathematics papers, with worked answers. The
            official past papers are published by the Department of Basic Education.
          </p>
        </div>
        <div className="subject-card__actions">
          <Link to="/practice/dbe/mathematics" className="btn btn--primary btn--sm">
            Practise DBE Mathematics <Icon name="arrow-right" size={14} />
          </Link>
          <a
            href="https://www.education.gov.za/Curriculum/NationalSeniorCertificate(NSC)Examinations/NSCPastExaminationpapers.aspx"
            className="btn btn--ghost btn--sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            Official DBE papers
          </a>
        </div>
      </section>
    </div>
  );
}
