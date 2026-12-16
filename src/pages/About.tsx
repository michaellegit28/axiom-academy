import { Icon } from '../components/Icon';
import { QuasarsTeam } from '../components/QuasarsTeam';
import { ThemeSwitch } from '../components/ThemeSwitch';
import { PageHeader } from '../components/ui';
import { MOCK_BLUEPRINT, MOCK_DURATION_MINUTES, SUBJECT_MAX_SCORE, TOTAL_MAX_SCORE } from '../data/blueprint';
import { QUESTIONS } from '../data/questions';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const STEPS = [
  {
    title: 'Learn, then practise',
    body: 'Read a topic lesson with its rules and worked examples, solve the problems yourself, then test what you have learnt.',
  },
  {
    title: 'Sit a full mock exam',
    body: `Choose three electives with English. You get the JAMB paper of 180 questions in ${MOCK_DURATION_MINUTES} minutes, in full-screen exam mode.`,
  },
  {
    title: 'Review and revise',
    body: 'Results show which topics need work, and the reasoning behind each answer.',
  },
];

export default function About() {
  useDocumentTitle('About');
  const totalItems = Object.values(MOCK_BLUEPRINT).reduce((sum, n) => sum + n, 0);

  return (
    <div className="container stack-xl prose-width">
      <PageHeader
        eyebrow="About Gen 300+"
        title="Practice that tells you what to fix"
        description="Gen 300+ helps JAMB candidates practise under realistic conditions, understand every answer and see where to focus."
      />

      <section className="card stack-sm" aria-labelledby="appearance-title">
        <h2 id="appearance-title" className="section-title">
          Appearance
        </h2>
        <p className="small muted">Choose light or dark, or match your device.</p>
        <ThemeSwitch />
      </section>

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

      <section className="card stack-md" aria-labelledby="format-title">
        <h2 id="format-title" className="section-title">
          <Icon name="layers" size={20} /> The mock exam format
        </h2>
        <ul className="bullets">
          <li>
            <strong>English Language</strong> is compulsory, with {MOCK_BLUEPRINT.english} questions.
          </li>
          <li>
            Three electives, with {MOCK_BLUEPRINT.mathematics} questions each. Electives can be Mathematics, Physics,
            Chemistry or Biology.
          </li>
          <li>
            {totalItems} questions in {MOCK_DURATION_MINUTES} minutes. The timer keeps running across page reloads.
          </li>
        </ul>
      </section>

      <section className="card stack-md" aria-labelledby="scoring-title">
        <h2 id="scoring-title" className="section-title">
          <Icon name="chart" size={20} /> How scores are estimated
        </h2>
        <p className="muted">
          JAMB does not publish its exact marking formula. Gen 300+ estimates a score with the published proportions:
        </p>
        <ul className="bullets">
          <li>
            English: each correct answer is worth 100 ÷ 60, about 1.67 marks, so the subject scores out of {SUBJECT_MAX_SCORE}.
          </li>
          <li>
            Each other subject: each correct answer is worth 100 ÷ 40 = 2.5 marks, out of {SUBJECT_MAX_SCORE}.
          </li>
          <li>
            The total is the sum of the four subjects, out of {TOTAL_MAX_SCORE}, rounded to a whole number.
          </li>
          <li>There is no negative marking. Wrong and unanswered questions both score zero.</li>
        </ul>
        <p className="small muted">
          Treat these as estimates for planning. Your official JAMB result is final.
        </p>
      </section>

      <section className="card stack-md" aria-labelledby="questions-title">
        <h2 id="questions-title" className="section-title">
          <Icon name="book" size={20} /> About the questions
        </h2>
        <p className="muted">
          All {QUESTIONS.length} questions were written for Gen 300+ in the JAMB style. They are original and are not
          official JAMB questions. Each question is tagged with its subject, topic, difficulty and review status.
        </p>
        <p className="muted">
          Questions are marked as <strong>draft</strong> until a subject specialist has checked them. If you spot an
          error, please report it, so it can be corrected before the next review.
        </p>
      </section>

      <section className="card stack-md" aria-labelledby="tools-title">
        <h2 id="tools-title" className="section-title">
          <Icon name="spark" size={20} /> Tools during practice and exams
        </h2>
        <ul className="bullets">
          <li>
            A <strong>calculator</strong> with basic and scientific modes, degree or radian trigonometry, and keyboard
            input.
          </li>
          <li>
            <strong>Diagrams</strong> for questions where a picture helps: triangles drawn to scale, graphs, circuits,
            force diagrams and labelled biology figures.
          </li>
          <li>
            <strong>Reading passages</strong> shown with the questions that use them.
          </li>
        </ul>
      </section>

      <section className="card stack-md" aria-labelledby="privacy-title">
        <h2 id="privacy-title" className="section-title">
          <Icon name="shield" size={20} /> Your data
        </h2>
        <ul className="bullets">
          <li>No account or sign-up is required, and nothing is sent to a server.</li>
          <li>Your name, attempts, drafts and settings are stored only in this browser.</li>
          <li>
            Use “Remove my name” in the name dialog, or “Clear progress” on the Progress page, to delete data without
            clearing everything else.
          </li>
        </ul>
      </section>

      <QuasarsTeam />

      <section className="card stack-md notice" aria-labelledby="affiliation-title">
        <h2 id="affiliation-title" className="section-title">
          <Icon name="info" size={20} /> Not affiliated with JAMB
        </h2>
        <p className="muted">
          Gen 300+ is an independent study aid. It is not affiliated with, endorsed by, or connected to the Joint
          Admissions and Matriculation Board (JAMB).
        </p>
      </section>
    </div>
  );
}
