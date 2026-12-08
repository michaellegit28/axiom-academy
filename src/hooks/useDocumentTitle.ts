import { useEffect } from 'react';

const SITE_NAME = 'Gen 300+';

/** Updates the browser tab title so each screen is identifiable in history and tabs. */
export function useDocumentTitle(title?: string): void {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · JAMB practice`;
  }, [title]);
}
