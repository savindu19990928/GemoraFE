/**
 * Tiny pub/sub for busy state.
 *
 * One signal feeds it:
 *  - "busy": something is loading (API resource, form submission, first paint)
 */

type BusyListener = (busy: boolean) => void;

const busyListeners = new Set<BusyListener>();

let busyCount = 0;

function emitBusy() {
  const busy = busyCount > 0;
  busyListeners.forEach((listener) => listener(busy));
}

export function subscribeBusy(listener: BusyListener): () => void {
  busyListeners.add(listener);
  listener(busyCount > 0);
  return () => {
    busyListeners.delete(listener);
  };
}

export function pushBusy(): void {
  busyCount += 1;
  emitBusy();
}

export function popBusy(): void {
  busyCount = Math.max(0, busyCount - 1);
  emitBusy();
}

/** Smooth vertical scroll. */
export function smoothScrollToY(top: number): void {
  if (typeof window === 'undefined') return;
  const target = Math.max(0, top);
  const delta = target - window.scrollY;
  if (Math.abs(delta) < 8) return;
  window.scrollTo({ top: target, behavior: 'smooth' });
}

/** Scrolls an element into view under the fixed header. */
export function smoothScrollIntoView(element: HTMLElement, offset = 104): void {
  if (typeof window === 'undefined') return;
  smoothScrollToY(element.getBoundingClientRect().top + window.scrollY - offset);
}

/** Smooth horizontal scroll inside a carousel track. */
export function smoothScrollTrackTo(track: HTMLElement, left: number): void {
  track.scrollTo({ left, behavior: 'smooth' });
}