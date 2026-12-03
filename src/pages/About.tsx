import { Icon } from '../components/Icon';
import { PageHeader } from '../components/ui';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const STEPS = [
  { title: 'Practise by subject', body: 'Pick a subject and topic, then answer at your own pace with instant explanations.' },
  { title: 'Sit a mock exam', body: 'Choose English plus up to three electives and a time limit. Work in full-screen exam mode.' },
  { title: 'Review and revise', body: 'Every session shows which topics need work, with the reason behind each answer.' },
];

export default function About() {
  useDocumentTitle('About');

  return (
    <div className="container stack-xl prose-width">
      <PageHeader
        eyebrow="About Gen 300+"
        title="Practice that tells you what to fix"
        description="Gen 300+ helps JAMB candidates practise under realistic conditions and understand every result."
      />

      <section className="stack-md" aria-labelledby="how-title">
        <h2 id="how-title" className="section-title">
          How it works
        </h2>
        <ol className="steps list-reset">
          {STEPS.map((step, index) => (
            <li key={step.title} className="card step">
              <span className="step__num">{index + 1}</span>
              <div>
                <h3 className="step__title">{step.title}</h3>
                <p className="muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="card stack-md" aria-labelledby="privacy-title">
        <h2 id="privacy-title" className="section-title">
          <Icon name="shield" size={20} /> Your data
        </h2>
        <ul className="bullets">
          <li>No account or sign-up is required.</li>
          <li>Your attempts, drafts and settings are stored only in this browser.</li>
          <li>Clearing your browser’s site data removes them. Use “Clear progress” on the Progress page to remove them without clearing everything else.</li>
        </ul>
      </section>

      <section className="card stack-md notice" aria-labelledby="content-title">
        <h2 id="content-title" className="section-title">
          <Icon name="info" size={20} /> About the questions
        </h2>
        <p className="muted">
          The questions in this preview are short samples written to test the interface. They are not
          JAMB questions. Before launch, every question will be original or licensed, reviewed for accuracy,
          and tagged with its subject, topic, difficulty and review status.
        </p>
      </section>
    </div>
  );
}
