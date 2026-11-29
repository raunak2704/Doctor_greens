import { useEffect } from 'react';

export function useDocumentTitle(title: string, description?: string): void {
  useEffect(() => {
    const originalTitle = document.title;
    document.title = `${title} | Doctor Greens`;

    const metaEl = document.querySelector('meta[name="description"]');
    const originalDescription = metaEl?.getAttribute('content') ?? null;
    if (description && metaEl) {
      metaEl.setAttribute('content', description);
    }

    return () => {
      document.title = originalTitle;
      if (originalDescription !== null && metaEl) {
        metaEl.setAttribute('content', originalDescription);
      }
    };
  }, [title, description]);
}
