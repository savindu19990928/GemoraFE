/**
 * Tiny pub/sub the custom cursor listens to.
 *
 * Two signals feed it:
 *  - "busy": something is loading (API resource, form submission, first paint)
 *  - "auto scroll": the page is being scrolled BY THE APP, not by the user, so
 *    the crown can dash in the direction the viewport is travelling.
 */

export type ScrollDirection = 'up' | 'down' | 'left' | 'right';

type DirectionListener = (direction: ScrollDirection | null) => void;
type BusyListener = (busy: boolean) => void;

const directionListeners = new Set<DirectionListener>();
const busyListeners = new Set<BusyListener>();

let direction: ScrollDirection | null = null;
let directionTimer: ReturnType<typeof setTimeout> | undefined;
let busyCount = 0;

function emitDirection() {
  directionListeners.forEach((listener) => listener(direction));
}

function emitBusy() {
  const busy = busyCount > 0;
  busyListeners.forEach((listener) => listener(busy));
}

export function subscribeAutoScroll(listener: DirectionListener): () => void {
  directionListeners.add(listener);
  listener(direction);
  return () => {
    directionListeners.delete(listener);
  };
}

export function subscribeBusy(listener: BusyListener): () => void {
  busyListeners.add(listener);
  listener(busyCount > 0);
  return () => {
    busyListeners.delete(listener);
  };
}

export function beginAutoScroll(next: ScrollDirection, durationMs = 700): void {
  direction = next;
  emitDirection();
  clearTimeout(directionTimer);
  directionTimer = setTimeout(() => {
    direction = null;
    emitDirection();
  }, durationMs);
}

export function pushBusy(): void {
  busyCount += 1;
  emitBusy();
}

export function popBusy(): void {
  busyCount = Math.max(0, busyCount - 1);
  emitBusy();
}

/** Smooth vertical scroll that announces its direction to the cursor. */
export function smoothScrollToY(top: number): void {
  if (typeof window === 'undefined') return;
  const target = Math.max(0, top);
  const delta = target - window.scrollY;
  if (Math.abs(delta) < 8) return;
  beginAutoScroll(delta > 0 ? 'down' : 'up', Math.min(1400, 420 + Math.abs(delta) * 0.4));
  window.scrollTo({ top: target, behavior: 'smooth' });
}

/** Scrolls an element into view under the fixed header, announcing direction. */
export function smoothScrollIntoView(element: HTMLElement, offset = 104): void {
  if (typeof window === 'undefined') return;
  smoothScrollToY(element.getBoundingClientRect().top + window.scrollY - offset);
}

/** Smooth horizontal scroll inside a carousel track, announcing direction. */
export function smoothScrollTrackTo(track: HTMLElement, left: number): void {
  const delta = left - track.scrollLeft;
  if (Math.abs(delta) > 6) beginAutoScroll(delta > 0 ? 'right' : 'left', 600);
  track.scrollTo({ left, behavior: 'smooth' });
}