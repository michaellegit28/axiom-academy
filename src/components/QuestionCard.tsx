import { useId } from 'react';
import { getPassage } from '../data/questions';
import { getSubject } from '../data/subjects';
import type { Passage, Question } from '../types';
import { Diagram } from './Diagram';
import { Icon } from './Icon';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

interface QuestionCardProps {
  question: Question;
  /** Zero-based position in the current session, used for "Question n of N". */
  position: number;
  total: number;
  selected: number | null;
  onSelect: (index: number) => void;
  /** When true, reveals the correct answer and explanation (practice mode). */
  revealAnswer?: boolean;
  disabled?: boolean;
  /** Shows the subject, topic and count row. Screens with their own header turn it off. */
  showMeta?: boolean;
}

export function QuestionCard({
  question,
  position,
  total,
  selected,
  onSelect,
  revealAnswer = false,
  disabled = false,
  showMeta = true,
}: QuestionCardProps) {
  const promptId = useId();
  const subject = getSubject(question.subject);
  const passage = getPassage(question.passageId);
  const isCorrect = selected !== null && selected === question.answerIndex;

  return (
    <article className="card question" aria-labelledby={promptId}>
      {showMeta && (
        <header className="question__meta">
          <span className={`badge accent-${subject?.accent ?? 'emerald'}`}>{subject?.name ?? question.subject}</span>
          <span className="badge badge--muted">{question.topic}</span>
          <span className="question__count">
            Question {position + 1} of {total}
          </span>
        </header>
      )}

      {passage && <PassageBlock passage={passage} />}

      {question.diagram && <Diagram diagram={question.diagram} />}

      <p id={promptId} className="question__prompt">
        {question.prompt}
      </p>

      <div className="options" role="group" aria-labelledby={promptId}>
        {question.options.map((option, index) => {
          const isSelected = selected === index;
          const isAnswer = index === question.answerIndex;
          const classes = ['option'];
          if (isSelected) classes.push('is-selected');
          if (revealAnswer && isAnswer) classes.push('is-correct');
          if (revealAnswer && isSelected && !isAnswer) classes.push('is-wrong');

          return (
            <button
              key={`${index}-${option}`}
              type="button"
              className={classes.join(' ')}
              aria-pressed={isSelected}
              disabled={disabled}
              onClick={() => onSelect(index)}
            >
              <span className="option__letter">{LETTERS[index]}</span>
              <span className="option__text">{option}</span>
              {revealAnswer && isAnswer && <Icon name="check" size={18} className="option__state" />}
              {revealAnswer && isSelected && !isAnswer && <Icon name="x" size={18} className="option__state" />}
            </button>
          );
        })}
      </div>

      {revealAnswer && selected !== null && (
        <div className={isCorrect ? 'feedback feedback--correct' : 'feedback feedback--wrong'} role="status">
          <strong>{isCorrect ? 'Correct.' : `Not quite. The answer is ${LETTERS[question.answerIndex]}.`}</strong>
          <p>{question.explanation}</p>
        </div>
      )}
    </article>
  );
}

function PassageBlock({ passage }: { passage: Passage }) {
  return (
    <details className="passage" open>
      <summary className="passage__summary">
        <Icon name="book" size={16} />
        <span>
          Read the {passage.kind === 'cloze' ? 'passage and fill the gaps' : 'passage'}: <strong>{passage.title}</strong>
        </span>
      </summary>
      <div className="passage__body">
        {passage.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </details>
  );
}
