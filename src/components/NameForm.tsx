import { useId, useState, type FormEvent } from 'react';
import { forgetName, saveName, useStudentName } from '../lib/profile';

interface NameFormProps {
  submitLabel?: string;
  autoFocus?: boolean;
  onSaved?: (name: string) => void;
  /** Hides the privacy note, for use inside tight spaces. */
  compact?: boolean;
}

/** Collects the student's name. It is stored only in this browser. */
export function NameForm({ submitLabel = 'Save name', autoFocus = false, onSaved, compact = false }: NameFormProps) {
  const current = useStudentName();
  const [value, setValue] = useState(current ?? '');
  const [error, setError] = useState<string | null>(null);
  const inputId = useId();
  const errorId = useId();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = saveName(value);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setError(null);
    setValue(result.name);
    onSaved?.(result.name);
  };

  return (
    <form className="name-form" onSubmit={submit} noValidate>
      <label htmlFor={inputId} className="name-form__label">
        Your name
      </label>
      <div className="name-form__row">
        <input
          id={inputId}
          className="name-form__input"
          type="text"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            if (error) setError(null);
          }}
          placeholder="e.g. Ada Okafor"
          autoComplete="name"
          maxLength={60}
          autoFocus={autoFocus}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
        />
        <button type="submit" className="btn btn--primary">
          {submitLabel}
        </button>
      </div>
      {error && (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
      {!compact && (
        <p className="small muted">Used only to greet you on this device. Nothing is sent anywhere.</p>
      )}
      {current && (
        <button type="button" className="link-button small" onClick={() => forgetName()}>
          Remove my name from this device
        </button>
      )}
    </form>
  );
}
