import { useEffect, useState } from 'react';

/**
 * Checks `(hover: hover) and (pointer: fine)` so 3D mouse tilt runs only on desktop mouse devices.
 */
export function useSupportsHoverTilt(): boolean {
  const [supported, setSupported] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mql = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onChange = () => setSupported(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return supported;
}
