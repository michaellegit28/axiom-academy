import { useId, useState } from 'react';
import { getPassage } from '../data/questions';
import type { Question } from '../types';
import { Diagram } from './Diagram';
import { Icon } from './Icon';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

interface WorkedExampleProps {
  question: Question;
  number: number;
}

/**
 * A problem the student attempts before the working is shown. The options are
 * listed without marks, so the example works as a problem to solve first.
 */
export function WorkedExample({ question, number }: WorkedExampleProps) {
  const [showing, setShowing] = useState(false);
  const promptId = useId();
  const passage = getPassage(question.passageId);

  return (
    <article className="example" aria-labelledby={promptId}>
      <header className="example__head">
        <span className="example__number">Example {number}</span>
        <span className="small muted">Try it before you look at the working</span>
      </header>

      {passage && (
        <details className="example__passage">
          <summary>
            <Icon name="book" size={16} /> Read the passage: <strong>{passage.title}</strong>
          </summary>
          <div className="example__passage-body">
            {passage.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </details>
      )}

      {question.diagram && <Diagram diagram={question.diagram} />}

      <p id={promptId} className="example__prompt">
        {question.prompt}
      </p>

      <ol className="example__options" aria-label="Options">
        {question.options.map((option, index) => {
          const isAnswer = index === question.answerIndex;
          const className = showing && isAnswer ? 'example__option is-answer' : 'example__option';
          return (
            <li key={`${index}-${option}`} className={className}>
              <span className="option__letter">{LETTERS[index]}</span>
              <span className="example__option-text">{option}</span>
              {showing && isAnswer && <Icon name="check" size={18} className="example__option-mark" />}
            </li>
          );
        })}
      </ol>

      {showing ? (
        <div className="example__working">
          <h3 className="example__working-title">Working</h3>
          <p>{question.explanation}</p>
          <p className="example__answer">
            Answer: <strong>{LETTERS[question.answerIndex]}</strong>
          </p>
        </div>
      ) : (
        <button type="button" className="btn btn--ghost btn--sm example__reveal" onClick={() => setShowing(true)}>
          Show the working
        </button>
      )}
    </article>
  );
}
