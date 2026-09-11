import { useEffect, type RefObject } from 'react';

interface DragScrollOptions {
  /** Snap back to the nearest full-width slide when the drag is released. */
  snapToPage?: boolean;
}

/**
 * Lets a mouse drag an overflow-x container the way a finger already can.
 * Touch and trackpad scrolling are left untouched — only mouse drags are
 * intercepted — and the click that follows a drag is swallowed so dragging
 * across a card never triggers it.
 */
export function useDragScroll<T extends HTMLElement>(
ref: RefObject<T | null>,
{ snapToPage = false }: DragScrollOptions = {})
{
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let activePointer: number | null = null;
    let startX = 0;
    let startScroll = 0;
    let dragging = false;

    const suppressClick = (event: MouseEvent) => {
      event.preventDefault();
      event.stopPropagation();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      activePointer = event.pointerId;
      startX = event.clientX;
      startScroll = element.scrollLeft;
      dragging = false;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (activePointer === null || event.pointerId !== activePointer) return;
      const dx = event.clientX - startX;
      if (!dragging) {
        if (Math.abs(dx) < 5) return;
        dragging = true;
        element.setPointerCapture(activePointer);
        element.style.scrollSnapType = 'none';
        element.classList.add('is-dragging');
      }
      event.preventDefault();
      element.scrollLeft = startScroll - dx;
    };

    const onPointerUp = (event: PointerEvent) => {
      if (activePointer === null || event.pointerId !== activePointer) return;
      if (element.hasPointerCapture(activePointer)) element.releasePointerCapture(activePointer);
      activePointer = null;
      if (!dragging) return;
      dragging = false;
      element.classList.remove('is-dragging');
      element.style.scrollSnapType = '';
      if (snapToPage && element.clientWidth > 0) {
        const page = Math.round(element.scrollLeft / element.clientWidth);
        element.scrollTo({ left: page * element.clientWidth, behavior: 'smooth' });
      }
      element.addEventListener('click', suppressClick, { capture: true, once: true });
      setTimeout(() => element.removeEventListener('click', suppressClick, true), 0);
    };

    const onDragStart = (event: Event) => event.preventDefault();

    element.addEventListener('pointerdown', onPointerDown);
    element.addEventListener('pointermove', onPointerMove);
    element.addEventListener('pointerup', onPointerUp);
    element.addEventListener('pointercancel', onPointerUp);
    element.addEventListener('dragstart', onDragStart);
    return () => {
      element.removeEventListener('pointerdown', onPointerDown);
      element.removeEventListener('pointermove', onPointerMove);
      element.removeEventListener('pointerup', onPointerUp);
      element.removeEventListener('pointercancel', onPointerUp);
      element.removeEventListener('dragstart', onDragStart);
    };
  }, [ref, snapToPage]);
}