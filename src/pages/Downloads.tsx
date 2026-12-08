import { Icon } from '../components/Icon';
import { PageHeader } from '../components/ui';
import { LESSONS_BY_SUBJECT } from '../data/lessons';
import { QUESTIONS } from '../data/questions';
import { SUBJECTS } from '../data/subjects';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { workedExamples } from '../lib/examples';
import { downloadFile, subjectDocument, subjectFileName } from '../lib/notes';
import type { Subject } from '../types';

/** Study notes for each subject, saved as one offline file. Works on the website with no account. */
export default function Downloads() {
  useDocumentTitle('Downloads');

  return (
    <div className="container stack-lg">
      <PageHeader
        eyebrow="Downloads"
        title="Study notes to keep"
        description="Each subject's lessons in one file: key ideas, rules, common mistakes and worked examples with their working."
      />

      <ul className="download-list list-reset" aria-label="Subject notes">
        {SUBJECTS.map((subject) => (
          <SubjectNotes key={subject.id} subject={subject} />
        ))}
      </ul>

      <section className="card download-app" aria-labelledby="install-app">
        <h2 id="install-app">Install Gen 300+ on your phone</h2>
        <p>
          You can add Gen 300+ to your home screen from the website, with no app store and no download. It then opens
          full screen, like an app. Website updates appear the next time you open it.
        </p>
        <ol>
          <li>
            <strong>Android (Chrome):</strong> open this site, tap the menu (⋮) and choose <strong>Install app</strong> or{' '}
            <strong>Add to Home screen</strong>.
          </li>
          <li>
            <strong>iPhone (Safari):</strong> open this site, tap the Share button and choose{' '}
            <strong>Add to Home Screen</strong>.
          </li>
        </ol>
        <p className="small muted">The app needs an internet connection when you open it.</p>
      </section>

      <section className="card download-howto" aria-labelledby="how-to-use">
        <h2 id="how-to-use">Using the files</h2>
        <ol>
          <li>Open the file in any browser. It needs no internet connection.</li>
          <li>Print it, or choose Save as PDF in the print dialog to keep a PDF copy.</li>
          <li>Single lessons can be downloaded from the top of each lesson page.</li>
        </ol>
        <p className="small muted">The files contain lessons and questions only. Your scores are not included.</p>
      </section>
    </div>
  );
}

function SubjectNotes({ subject }: { subject: Subject }) {
  const lessons = LESSONS_BY_SUBJECT[subject.id] ?? [];
  const download = () => {
    const entries = lessons.map((lesson) => ({
      lesson,
      examples: workedExamples(subject.id, lesson.topic, QUESTIONS),
    }));
    downloadFile(subjectFileName(subject.id), subjectDocument(subject, entries));
  };

  return (
    <li className="download-item card">
      <div className="download-item__text">
        <span className={`badge accent-${subject.accent}`}>{subject.name}</span>
        <h2 className="download-item__title">{subject.name} notes</h2>
        <p className="small muted">
          {lessons.length} topics with worked examples
          {subject.compulsory ? ' · Compulsory' : ''}
        </p>
      </div>
      <button type="button" className="btn btn--primary btn--sm" onClick={download}>
        <Icon name="download" size={16} /> Download
      </button>
    </li>
  );
}
