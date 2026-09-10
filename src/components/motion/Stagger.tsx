import React, { useCallback, useRef } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';
import { EASE_SILK, SPRING_POP, staggerParent, VIEWPORT_SOFT } from '../../utils/motion';

type MotionTag =
'div' |
'ul' |
'ol' |
'li' |
'section' |
'header' |
'footer' |
'nav' |
'span' |
'p' |
'h1' |
'h2' |
'h3' |
'article' |
'figure' |
'dl' |
'dd' |
'blockquote';

interface StaggerProps {
  children: React.ReactNode;
  /** Gap between each child, in seconds. */
  step?: number;
  /** Wait before the first child moves. */
  delay?: number;
  as?: MotionTag;
  className?: string;
  id?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-hidden'?: boolean;
  /** Drive from mount rather than scroll — for panels and menus. */
  onMount?: boolean;
  /** For groups that are themselves scroll containers, e.g. mobile rails. */
  innerRef?: React.Ref<HTMLDivElement>;
  onScroll?: React.UIEventHandler<HTMLDivElement>;
}

/**
 * Owns the rhythm for a group of `StaggerItem` children: they arrive one
 * after another instead of as a single slab. This is the workhorse behind the
 * mobile experience, where there is no hover to carry interest.
 */
export function Stagger({
  children,
  step = 0.075,
  delay = 0,
  as = 'div',
  className = '',
  id,
  onMount = false,
  innerRef,
  onScroll,
  ...aria
}: StaggerProps) {
  const Tag = motion[as] as typeof motion.div;
  const variants = staggerParent(step, delay);

  const localRef = useRef<HTMLDivElement | null>(null);
  const setRefs = useCallback(
    (node: HTMLDivElement | null) => {
      localRef.current = node;
      if (typeof innerRef === 'function') innerRef(node);else
      if (innerRef) (innerRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
    },
    [innerRef]
  );

  /* Scroll reveals run through `animate`, not `whileInView`. Framer only
     propagates variant labels to descendants via `initial`/`animate`, so a
     `whileInView` group hands its items `initial="hidden"` and no animate
     label — any item that mounts after the group has already revealed (async
     data arriving, a layout swapping) would be stranded at opacity 0. */
  const inView = useInView(localRef, { once: true, margin: VIEWPORT_SOFT.margin });

  return (
    <Tag
      ref={setRefs}
      onScroll={onScroll}
      id={id}
      variants={variants}
      initial="hidden"
      animate={onMount || inView ? 'visible' : 'hidden'}
      className={className}
      {...aria}>
      
      {children}
    </Tag>);

}

export type ItemMotion =
'up' |
'down' |
'left' |
'right' |
'scale' |
'zoom' |
'fade' |
'blur' |
'pop' |
'rule' |
'draw';

interface StaggerItemProps {
  children?: React.ReactNode;
  /** The shape of this child's arrival. Mix them within one group. */
  motionType?: ItemMotion;
  distance?: number;
  duration?: number;
  as?: MotionTag;
  className?: string;
  id?: string;
  'aria-hidden'?: boolean;
  /** Adds press feedback — the mobile stand-in for a hover state. */
  pressable?: boolean;
  /**
   * Makes this item a parent in its own right: its own `StaggerItem` children
   * arrive in sequence once it has landed. Lets a card reveal, then unpack.
   */
  childStep?: number;
}

function itemVariants(
type: ItemMotion,
distance: number,
duration: number,
childStep?: number)
: Variants {
  const nest = childStep ? { staggerChildren: childStep, delayChildren: duration * 0.45 } : {};
  const settle = { duration, ease: EASE_SILK, ...nest };

  switch (type) {
    case 'down':
      return { hidden: { opacity: 0, y: -distance }, visible: { opacity: 1, y: 0, transition: settle } };
    case 'left':
      return { hidden: { opacity: 0, x: distance }, visible: { opacity: 1, x: 0, transition: settle } };
    case 'right':
      return { hidden: { opacity: 0, x: -distance }, visible: { opacity: 1, x: 0, transition: settle } };
    case 'scale':
      return { hidden: { opacity: 0, scale: 0.94 }, visible: { opacity: 1, scale: 1, transition: settle } };
    /** Settles down from slightly over-size — for photography, where scaling
     *  up from below 1 would expose the edges of its own frame. */
    case 'zoom':
      return { hidden: { opacity: 0, scale: 1.12 }, visible: { opacity: 1, scale: 1, transition: settle } };
    case 'fade':
      return { hidden: { opacity: 0 }, visible: { opacity: 1, transition: settle } };
    case 'blur':
      return {
        hidden: { opacity: 0, y: distance, filter: 'blur(7px)' },
        visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: settle }
      };
    case 'pop':
      return {
        hidden: { opacity: 0, scale: 0.6 },
        visible: { opacity: 1, scale: 1, transition: { ...SPRING_POP, ...nest } }
      };
    /** A hairline that draws out from its left edge. */
    case 'rule':
      return {
        hidden: { opacity: 0, scaleX: 0 },
        visible: { opacity: 1, scaleX: 1, transition: settle }
      };
    /** A vertical line that draws downward. */
    case 'draw':
      return {
        hidden: { opacity: 0, scaleY: 0 },
        visible: { opacity: 1, scaleY: 1, transition: settle }
      };
    case 'up':
    default:
      return { hidden: { opacity: 0, y: distance }, visible: { opacity: 1, y: 0, transition: settle } };
  }
}

/**
 * One beat inside a `Stagger`. It carries no timing of its own — the parent
 * decides when it moves — so groups stay in rhythm however they are composed.
 */
export function StaggerItem({
  children,
  motionType = 'up',
  distance = 22,
  duration = 0.6,
  as = 'div',
  className = '',
  id,
  pressable = false,
  childStep,
  ...aria
}: StaggerItemProps) {
  const Tag = motion[as] as typeof motion.div;

  return (
    <Tag
      id={id}
      variants={itemVariants(motionType, distance, duration, childStep)}
      whileTap={pressable ? { scale: 0.975, transition: { duration: 0.12, ease: 'easeOut' } } : undefined}
      className={className}
      {...aria}>
      
      {children}
    </Tag>);

}