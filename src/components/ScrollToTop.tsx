import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { smoothScrollIntoView } from '../utils/cursorSignals';

/**
 * Every navigation to a new page starts at the top. Hash links (e.g. /services#bulk)
 * still scroll to their section once the page has painted.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const frame = requestAnimationFrame(() => {
        const el = document.getElementById(hash.slice(1));
        if (el) smoothScrollIntoView(el);else
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      });
      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    // A second pass after paint catches pages whose content mounts asynchronously.
    const frame = requestAnimationFrame(() => window.scrollTo(0, 0));
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}