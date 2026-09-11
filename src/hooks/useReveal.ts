import { useEffect, useState, type RefObject } from 'react';

interface RevealOptions {
  /** How far into the viewport the element must travel before it reveals. */
  threshold?: number;
  /** Reveal on mount instead of on scroll — for panels, menus and modals. */
  immediate?: boolean;
}

/**
 * A scroll reveal with one guarantee: content never stays invisible.
 *
 * Framer's `useInView` is a thin wrapper over IntersectionObserver, and on iOS
 * Safari an observer registered while its element sits inside a clipped or
 * transformed ancestor can simply never fire — which stranded whole sections
 * at opacity 0 on Apple devices. This hook keeps the observer as the primary
 * trigger and adds two backstops: an immediate measurement on mount, and a
 * passive scroll/resize check. Once revealed it latches, so nothing can hide
 * again when a layout swaps underneath it.
 */
export function useReveal(
ref: RefObject<Element | null>,
{ threshold = 0.08, immediate = false }: RevealOptions = {})
: boolean {
  const [revealed, setRevealed] = useState(immediate);

  useEffect(() => {
    if (revealed || typeof window === 'undefined') return;
    if (immediate) {
      setRevealed(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    /* No observer at all (very old engines): show the content, always. */
    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const isNear = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return false;
      const height = window.innerHeight || document.documentElement.clientHeight || 0;
      return rect.top < height * (1 - threshold) && rect.bottom > 0;
    };

    if (isNear()) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setRevealed(true);
      },
      { rootMargin: `0px 0px -${Math.round(threshold * 100)}% 0px` }
    );
    observer.observe(el);

    const check = () => {
      if (isNear()) setRevealed(true);
    };
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    window.addEventListener('orientationchange', check);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
      window.removeEventListener('orientationchange', check);
    };
  }, [ref, revealed, threshold, immediate]);

  return revealed;
}