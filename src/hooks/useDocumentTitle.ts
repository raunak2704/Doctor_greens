import { useEffect } from 'react';

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    const originalTitle = document.title;
    document.title = `${title} | Doctor Greens`;

    return () => {
      document.title = originalTitle;
    };
  }, [title]);
}

