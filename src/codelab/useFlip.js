import { useLayoutEffect, useRef } from 'react';

// FLIP: when an element with data-flip moves in the layout, glide it from its
// old position. Only transform is animated.
export function useFlip() {
  const ref = useRef(null);
  const last = useRef(new Map());
  useLayoutEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const now = new Map();
    ref.current?.querySelectorAll('[data-flip]').forEach((el) => {
      const key = el.dataset.flip;
      const p = { x: el.offsetLeft, y: el.offsetTop };
      const old = last.current.get(key);
      now.set(key, p);
      if (!still && old && (old.x !== p.x || old.y !== p.y)) {
        el.animate(
          [{ transform: `translate(${old.x - p.x}px, ${old.y - p.y}px)` }, { transform: 'none' }],
          { duration: 360, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' },
        );
      }
    });
    last.current = now;
  });
  return ref;
}
