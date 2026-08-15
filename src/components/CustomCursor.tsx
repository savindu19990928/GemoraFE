import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { LOGO_IMAGE } from '../data/site';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { subscribeAutoScroll, subscribeBusy, type ScrollDirection } from '../utils/cursorSignals';

const INTERACTIVE_SELECTOR =
'a[href], button, [role="button"], [role="tab"], select, summary, label[for], input[type="checkbox"], input[type="radio"], input[type="file"]';

const TEXT_SELECTOR =
'input:not([type="checkbox"]):not([type="radio"]):not([type="file"]), textarea, [contenteditable="true"]';

const DASH_VECTOR: Record<ScrollDirection, {x: number;y: number;}> = {
  up: { x: 0, y: -22 },
  down: { x: 0, y: 22 },
  left: { x: -22, y: 0 },
  right: { x: 22, y: 0 }
};

/* The original tapered blade — tip on (2.4, 1.4) so it lands on the pointer.
   BLADE_LIT is the inner face that catches the light, BLADE_SHADE the wing
   turned away from it; together they give the blade its cut-metal depth. */
const BLADE = 'M2.4 1.4 L19.8 17.9 L11.4 18.7 L8.5 26.4 Q6.2 12.6 2.4 1.4 Z';
const BLADE_LIT = 'M2.4 1.4 L11.4 18.7 L8.5 26.4 Q6.2 12.6 2.4 1.4 Z';
const BLADE_SHADE = 'M2.4 1.4 L19.8 17.9 L11.4 18.7 Z';

type CursorMode = 'default' | 'interactive' | 'text';
type ScrollbarAxis = 'y' | 'x' | null;

/**
 * Pointer-device only. Replaces the system cursor with a Gemora arrow cut from
 * the same gold as the crest, and a crown that trails behind it to report
 * state: spinning while something loads, dashing whenever the page scrolls.
 *
 * Scrollbar drags are handled explicitly — the browser stops sending pointer
 * moves once the thumb is grabbed, so the cursor is driven off scroll position
 * instead of disappearing.
 */
export function CustomCursor() {
  const finePointer = useMediaQuery('(pointer: fine)');
  const reduceMotion = useReducedMotion();

  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [pressed, setPressed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [pageLoading, setPageLoading] = useState(
    typeof document !== 'undefined' && document.readyState !== 'complete'
  );
  const [dash, setDash] = useState<ScrollDirection | null>(null);
  const [scrollbar, setScrollbar] = useState<ScrollbarAxis>(null);
  const scrollbarRef = useRef<ScrollbarAxis>(null);
  scrollbarRef.current = scrollbar;

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const spring = { stiffness: 340, damping: 30, mass: 0.55 };
  const crownX = useSpring(x, spring);
  const crownY = useSpring(y, spring);

  // The system cursor is only hidden once ours is on screen, so a page that
  // loads under a motionless mouse is never left with no pointer at all.
  useEffect(() => {
    if (!finePointer || !visible) return;
    document.documentElement.classList.add('cursor-hidden');
    return () => document.documentElement.classList.remove('cursor-hidden');
  }, [finePointer, visible]);

  useEffect(() => {
    if (!finePointer) return;

    const onMove = (event: PointerEvent) => {
      if (scrollbarRef.current) setScrollbar(null);
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      const target = event.target as Element | null;
      if (target?.closest?.(TEXT_SELECTOR)) setMode('text');else
      if (target?.closest?.(INTERACTIVE_SELECTOR)) setMode('interactive');else
      setMode('default');
    };

    const onDown = (event: PointerEvent) => {
      setPressed(true);
      const doc = document.documentElement;
      // A press past the layout viewport but inside the window is the scrollbar.
      if (event.clientX >= doc.clientWidth && event.clientX <= window.innerWidth) {
        setScrollbar('y');
        setVisible(true);
      } else if (event.clientY >= doc.clientHeight && event.clientY <= window.innerHeight) {
        setScrollbar('x');
        setVisible(true);
      }
    };

    const onUp = () => {
      setPressed(false);
      setScrollbar(null);
    };

    // Only vanish when the pointer truly leaves the window — not when it
    // crosses onto the scrollbar or any other browser-drawn furniture.
    const onLeave = (event: PointerEvent) => {
      if (event.relatedTarget) return;
      const insideWindow =
      event.clientX > 0 &&
      event.clientY > 0 &&
      event.clientX < window.innerWidth &&
      event.clientY < window.innerHeight;
      if (insideWindow) return;
      setVisible(false);
      setScrollbar(null);
    };
    const onEnter = () => setVisible(true);
    const onBlur = () => {
      setPressed(false);
      setScrollbar(null);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    window.addEventListener('blur', onBlur);
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('pointerenter', onEnter);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('pointerenter', onEnter);
    };
  }, [finePointer, x, y]);

  /* While the thumb is held the browser sends no pointer moves, so the cursor
     rides the scroll position instead — it keeps moving with the drag. */
  useEffect(() => {
    if (!finePointer || !scrollbar) return;
    const track = () => {
      const doc = document.documentElement;
      if (scrollbar === 'y') {
        const gutter = Math.max(12, window.innerWidth - doc.clientWidth);
        const max = doc.scrollHeight - window.innerHeight;
        const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        const thumb = Math.max(
          32,
          window.innerHeight * (window.innerHeight / Math.max(1, doc.scrollHeight))
        );
        x.set(window.innerWidth - gutter / 2);
        y.set(progress * (window.innerHeight - thumb) + thumb / 2);
      } else {
        const gutter = Math.max(12, window.innerHeight - doc.clientHeight);
        const max = doc.scrollWidth - window.innerWidth;
        const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollX / max)) : 0;
        const thumb = Math.max(
          32,
          window.innerWidth * (window.innerWidth / Math.max(1, doc.scrollWidth))
        );
        x.set(progress * (window.innerWidth - thumb) + thumb / 2);
        y.set(window.innerHeight - gutter / 2);
      }
    };
    track();
    window.addEventListener('scroll', track, { passive: true });
    window.addEventListener('resize', track);
    return () => {
      window.removeEventListener('scroll', track);
      window.removeEventListener('resize', track);
    };
  }, [finePointer, scrollbar, x, y]);

  useEffect(() => subscribeBusy(setBusy), []);
  useEffect(() => subscribeAutoScroll(setDash), []);

  // Manual scrolling gets a quieter response: the crown leans the way the page moves
  const [tilt, setTilt] = useState(0);
  useEffect(() => {
    if (!finePointer) return;
    let last = window.scrollY;
    let timer: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      const delta = window.scrollY - last;
      last = window.scrollY;
      if (Math.abs(delta) > 1) setTilt(delta > 0 ? 1 : -1);
      clearTimeout(timer);
      timer = setTimeout(() => setTilt(0), 150);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(timer);
    };
  }, [finePointer]);

  useEffect(() => {
    if (!pageLoading) return;
    const done = () => setPageLoading(false);
    window.addEventListener('load', done);
    return () => window.removeEventListener('load', done);
  }, [pageLoading]);

  if (!finePointer) return null;

  const loading = busy || pageLoading;
  const vector = dash ? DASH_VECTOR[dash] : null;
  const dashing = Boolean(vector) && !reduceMotion;
  const lit = mode === 'interactive' || Boolean(scrollbar);

  return (
    <div className="pointer-events-none fixed inset-0 z-[999] overflow-hidden" aria-hidden="true">
      {/* Arrow — sits exactly on the pointer */}
      <motion.div
        style={{ x, y }}
        animate={{ opacity: visible ? 1 : 0, scale: pressed ? 0.86 : 1 }}
        transition={{ duration: 0.12, ease: 'easeOut' }}
        className="absolute left-0 top-0">
        
        {mode === 'text' ? (
        /* Beam caret, bevelled in the same white */
        <svg
          width="11"
          height="22"
          viewBox="0 0 14 28"
          fill="none"
          className="-ml-[5.5px] -mt-[11px] drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]">
          
            <path
            d="M3.6 3.5h7M3.6 25.5h7M7.1 3.5v22"
            stroke="#0b0d10"
            strokeWidth="3.4"
            strokeLinecap="round" />
          
            <path
            d="M3 3h7M3 25h7M6.5 3v22"
            stroke="#ffffff"
            strokeWidth="1.9"
            strokeLinecap="round" />
          
            <path
            d="M6.9 4.4v19.2"
            stroke="#939aa3"
            strokeOpacity="0.75"
            strokeWidth="0.7"
            strokeLinecap="round" />
          
          </svg>) : (

        /* The blade, now in white and cut as a solid: an extruded body
           beneath it, a bright inner face and a shaded outer wing, so the
           arrow reads as a raised object rather than a flat glyph. */
        <svg
          width="15"
          height="19"
          viewBox="0 0 22 28"
          fill="none"
          className="-ml-[1px] -mt-[1px] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          
            <defs>
              <clipPath id="gemora-cursor-face">
                <path d={BLADE} />
              </clipPath>
            </defs>

            {/* Extruded depth beneath the face */}
            <path d={BLADE} transform="translate(1.15 1.3)" fill="#5b6069" />

            {/* The face */}
            <path
            d={BLADE}
            fill={lit ? '#ffffff' : '#f1f3f6'}
            className="transition-colors duration-200"
            stroke="#0b0d10"
            strokeWidth="1.4"
            strokeLinejoin="round" />
          

            <g clipPath="url(#gemora-cursor-face)">
              {/* Inner face catching the light */}
              <path d={BLADE_LIT} fill="#ffffff" />
              {/* Outer wing turned away from it */}
              <path d={BLADE_SHADE} fill="#9aa1aa" fillOpacity="0.6" />
            </g>

            {/* The fold between the two faces */}
            <path
            d="M2.4 1.4 L11.4 18.7"
            stroke="#aab1ba"
            strokeOpacity="0.85"
            strokeWidth="0.9"
            strokeLinecap="round" />
          
          </svg>)
        }
      </motion.div>

      {/* Crown — trails to the right of the arrow */}
      <motion.div
        style={{ x: reduceMotion ? x : crownX, y: reduceMotion ? y : crownY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        className="absolute left-0 top-0">
        
        <div className="absolute left-[13px] top-[9px]">
          {/* Motion trail, only while the app is auto-scrolling */}
          {dashing && vector &&
          <motion.div
            animate={{ x: [0, vector.x, 0], y: [0, vector.y, 0], opacity: [0, 0.45, 0] }}
            transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut', delay: 0.09 }}
            className="absolute inset-0 flex items-center justify-center">
            
              <img src={LOGO_IMAGE} alt="" aria-hidden="true" className="h-4 w-5 object-contain" />
            </motion.div>
          }

          <motion.div
            animate={
            dashing && vector ?
            { x: [0, vector.x, 0], y: [0, vector.y, 0], scale: 1.15, rotate: 0 } :
            {
              x: 0,
              y: tilt * 5,
              rotate: tilt * -9,
              scale: lit ? 1.35 : 1
            }
            }
            transition={
            dashing ?
            { duration: 0.5, repeat: Infinity, ease: 'easeInOut' } :
            { duration: 0.2, ease: [0.23, 1, 0.32, 1] }
            }
            className="relative flex h-5 w-5 items-center justify-center">
            
            {/* The crest itself — identical crown, colour and shape to the logo */}
            <img
              src={LOGO_IMAGE}
              alt=""
              aria-hidden="true"
              className="h-4 w-5 object-contain drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]" />
            

            {/* Loading — a ring winds around the crown */}
            {loading &&
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1, rotate: reduceMotion ? 0 : 360 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.18, ease: 'easeOut' },
                scale: { duration: 0.18, ease: 'easeOut' },
                rotate: { duration: 1.1, repeat: Infinity, ease: 'linear' }
              }}
              className="absolute -inset-[7px] rounded-full border border-dashed border-gold/80" />

            }

            {/* Interactive or scrollbar drag — a quiet ring confirms the target */}
            <motion.span
              animate={{ opacity: lit && !loading ? 1 : 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="absolute -inset-[7px] rounded-full border border-gold/45" />
            
          </motion.div>
        </div>
      </motion.div>
    </div>);

}