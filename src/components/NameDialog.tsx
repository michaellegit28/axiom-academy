import { useEffect, useId } from 'react';
import { NameForm } from './NameForm';

interface NameDialogProps {
  onClose: () => void;
}

/** Modal wrapper around the name form, opened from the site header. */
export function NameDialog({ onClose }: NameDialogProps) {
  const titleId = useId();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="modal card" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <h2 id={titleId} className="modal__title">
          What should we call you?
        </h2>
        <p className="muted">Gen 300+ will greet you by name and show your name on your results.</p>
        <NameForm submitLabel="Save" autoFocus onSaved={onClose} />
        <div className="modal__actions">
          <button type="button" className="btn btn--ghost" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
