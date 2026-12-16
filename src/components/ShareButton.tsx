import { useEffect, useState } from 'react';
import { Icon } from './Icon';

export const SITE_URL = 'https://michaellegit28.github.io/axiom-academy/';
const SHARE_TITLE = 'Gen 300+ JAMB practice';
const SHARE_TEXT = 'Practise JAMB with Gen 300+, a free study site for students.';

type Outcome = 'idle' | 'copied' | 'failed';

/**
 * Shares the site: uses the device's share sheet where it exists (most phones),
 * otherwise copies the link to the clipboard and confirms it.
 */
export function ShareButton({ className = 'btn btn--ghost' }: { className?: string }) {
  const [outcome, setOutcome] = useState<Outcome>('idle');

  useEffect(() => {
    if (outcome === 'idle') return;
    const timer = window.setTimeout(() => setOutcome('idle'), 2500);
    return () => window.clearTimeout(timer);
  }, [outcome]);

  async function share() {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: SHARE_TITLE, text: SHARE_TEXT, url: SITE_URL });
        return;
      } catch (error) {
        // The student closed the share sheet. Nothing else to do.
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(SITE_URL);
      setOutcome('copied');
    } catch {
      setOutcome('failed');
    }
  }

  const label = outcome === 'copied' ? 'Link copied' : outcome === 'failed' ? 'Could not copy' : 'Share this site';

  return (
    <button type="button" className={className} onClick={share}>
      <Icon name="share" size={17} /> <span>{label}</span>
      <span className="sr-only" aria-live="polite">
        {outcome === 'copied' ? 'The link has been copied.' : ''}
      </span>
    </button>
  );
}
