/**
 * Tiny app-wide signal bus plus the smooth-scroll helpers used by carousels
 * and in-page jump links.
 *
 * One signal lives here: "busy" — something is loading (an API resource, a
 * form submission, first paint). The boot overlay listens to it so the brand
 * loader stays up until the first data comes back.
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

/** Smooth vertical scroll to an absolute document offset. */
export function smoothScrollToY(top: number): void {
  if (typeof window === 'undefined') return;
  const target = Math.max(0, top);
  if (Math.abs(target - window.scrollY) < 8) return;
  window.scrollTo({ top: target, behavior: 'smooth' });
}

/** Scrolls an element into view, clearing the fixed header. */
export function smoothScrollIntoView(element: HTMLElement, offset = 104): void {
  if (typeof window === 'undefined') return;
  smoothScrollToY(element.getBoundingClientRect().top + window.scrollY - offset);
}

/** Smooth horizontal scroll inside a carousel track. */
export function smoothScrollTrackTo(track: HTMLElement, left: number): void {
  track.scrollTo({ left, behavior: 'smooth' });
}