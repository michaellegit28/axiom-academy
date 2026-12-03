import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { evaluate, formatResult, type AngleMode } from '../lib/calc';
import { Icon } from './Icon';

type Mode = 'basic' | 'scientific';

interface Key {
  label: string;
  /** Text inserted into the expression. Defaults to the label. */
  insert?: string;
  /** Visual style: `op` for operators, `fn` for scientific functions, `eq` for equals. */
  tone?: 'num' | 'op' | 'fn' | 'eq' | 'clear';
  /** Accessible name when the visible label is a symbol. */
  name?: string;
  action?: 'clear' | 'backspace' | 'equals';
}

const SCIENTIFIC_KEYS: Key[] = [
  { label: 'sin', insert: 'sin(', tone: 'fn' },
  { label: 'cos', insert: 'cos(', tone: 'fn' },
  { label: 'tan', insert: 'tan(', tone: 'fn' },
  { label: 'log', insert: 'log(', tone: 'fn', name: 'log base 10' },
  { label: 'ln', insert: 'ln(', tone: 'fn' },
  { label: '√', insert: 'sqrt(', tone: 'fn', name: 'square root' },
  { label: 'x²', insert: '^2', tone: 'fn', name: 'square' },
  { label: 'xʸ', insert: '^', tone: 'fn', name: 'power' },
  { label: 'π', insert: 'pi', tone: 'fn', name: 'pi' },
  { label: 'e', insert: 'e', tone: 'fn', name: 'Euler number' },
  { label: 'n!', insert: '!', tone: 'fn', name: 'factorial' },
  { label: '|x|', insert: 'abs(', tone: 'fn', name: 'absolute value' },
];

const BASIC_KEYS: Key[] = [
  { label: 'C', tone: 'clear', action: 'clear', name: 'clear' },
  { label: '⌫', tone: 'clear', action: 'backspace', name: 'backspace' },
  { label: '(', tone: 'op' },
  { label: ')', tone: 'op' },
  { label: '7', tone: 'num' },
  { label: '8', tone: 'num' },
  { label: '9', tone: 'num' },
  { label: '÷', insert: '/', tone: 'op', name: 'divide' },
  { label: '4', tone: 'num' },
  { label: '5', tone: 'num' },
  { label: '6', tone: 'num' },
  { label: '×', insert: '*', tone: 'op', name: 'multiply' },
  { label: '1', tone: 'num' },
  { label: '2', tone: 'num' },
  { label: '3', tone: 'num' },
  { label: '−', insert: '-', tone: 'op', name: 'minus' },
  { label: '0', tone: 'num' },
  { label: '.', tone: 'num', name: 'decimal point' },
  { label: '%', tone: 'op', name: 'percent' },
  { label: '+', tone: 'op', name: 'plus' },
];

/** Converts the stored ASCII expression into the symbols students expect to see. */
function toDisplay(expression: string): string {
  return expression
    .replace(/\*/g, '×')
    .replace(/\//g, '÷')
    .replace(/-/g, '−')
    .replace(/sqrt\(/g, '√(')
    .replace(/pi/g, 'π');
}

const KEYBOARD_INSERTS = new Set(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '+', '-', '*', '/', '^', '(', ')', '%', '!']);

/**
 * On-screen calculator for exam and practice screens. It supports basic
 * arithmetic and a scientific mode with degree or radian trigonometry. The
 * panel can be driven from the keyboard. Keys handled there are not passed to
 * the question shortcuts, so typing a number never answers a question by accident.
 */
export function Calculator() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>('basic');
  const [angle, setAngle] = useState<AngleMode>('deg');
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [freshResult, setFreshResult] = useState(false);
  const panelRef = useRef<HTMLElement>(null);

  // Live preview of the current expression, when it is complete and valid.
  const preview = useMemo(() => {
    if (!expression || result !== null) return null;
    try {
      return formatResult(evaluate(expression, angle));
    } catch {
      return null;
    }
  }, [expression, angle, result]);

  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open]);

  const insert = (text: string) => {
    setError(null);
    if (freshResult) {
      // After "=", a number starts a new calculation, but an operator continues the result.
      setResult(null);
      setFreshResult(false);
      setExpression(/^[+\-*/^!%]/.test(text) ? expression + text : text);
      return;
    }
    setResult(null);
    setExpression((prev) => prev + text);
  };

  const clear = () => {
    setExpression('');
    setResult(null);
    setError(null);
    setFreshResult(false);
  };

  const backspace = () => {
    setError(null);
    if (freshResult) {
      clear();
      return;
    }
    setResult(null);
    setExpression((prev) => prev.slice(0, -1));
  };

  const equals = () => {
    if (!expression) return;
    try {
      const value = formatResult(evaluate(expression, angle));
      setResult(value);
      setExpression(value);
      setFreshResult(true);
      setError(null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Check the expression');
    }
  };

  const press = (key: Key) => {
    if (key.action === 'clear') clear();
    else if (key.action === 'backspace') backspace();
    else if (key.action === 'equals') equals();
    else insert(key.insert ?? key.label);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key;
    let handled = true;

    if (KEYBOARD_INSERTS.has(key)) insert(key);
    else if (key === 'Enter' || key === '=') equals();
    else if (key === 'Backspace') backspace();
    else if (key === 'Delete') clear();
    else if (key === 'Escape') setOpen(false);
    else handled = false;

    if (handled) {
      event.preventDefault();
      // Stop the question shortcuts (1–4, A–D, arrows) from also firing.
      event.stopPropagation();
    }
  };

  const keys = mode === 'scientific' ? [...SCIENTIFIC_KEYS, ...BASIC_KEYS] : BASIC_KEYS;

  return (
    <>
      <button
        type="button"
        className="calc-fab"
        aria-expanded={open}
        aria-controls="calculator-panel"
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name="calc" size={18} /> {open ? 'Hide calculator' : 'Calculator'}
      </button>

      {open && (
        <section
          id="calculator-panel"
          ref={panelRef}
          className="calc card"
          role="dialog"
          aria-label="Calculator"
          tabIndex={-1}
          onKeyDown={onKeyDown}
        >
          <header className="calc__header">
            <div className="segmented" role="radiogroup" aria-label="Calculator mode">
              {(['basic', 'scientific'] as Mode[]).map((value) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={mode === value}
                  className={mode === value ? 'segmented__btn is-active' : 'segmented__btn'}
                  onClick={() => setMode(value)}
                >
                  {value === 'basic' ? 'Basic' : 'Scientific'}
                </button>
              ))}
            </div>
            {mode === 'scientific' && (
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => setAngle((value) => (value === 'deg' ? 'rad' : 'deg'))}
                aria-label={`Angle mode: ${angle === 'deg' ? 'degrees' : 'radians'}. Switch`}
              >
                {angle === 'deg' ? 'DEG' : 'RAD'}
              </button>
            )}
            <button type="button" className="icon-button" onClick={() => setOpen(false)} aria-label="Close calculator">
              <Icon name="x" size={18} />
            </button>
          </header>

          <div className="calc__display" aria-live="polite">
            <p className="calc__expression" title={expression}>
              {expression ? toDisplay(expression) : '\u00a0'}
            </p>
            <p className={error ? 'calc__result is-error' : 'calc__result'}>
              {error ?? result ?? (preview !== null ? `≈ ${preview}` : '0')}
            </p>
          </div>

          <div className="calc__keys" role="group" aria-label="Keys">
            {keys.map((key) => (
              <button
                key={`${mode}-${key.label}`}
                type="button"
                className={`calc__key calc__key--${key.tone ?? 'num'}`}
                aria-label={key.name}
                onClick={() => press(key)}
              >
                {key.label}
              </button>
            ))}
            <button type="button" className="calc__key calc__key--eq" onClick={equals}>
              =
            </button>
          </div>

          <p className="small muted calc__hint">Keyboard: numbers and + − × ÷ work · Enter = · Esc closes</p>
        </section>
      )}
    </>
  );
}
