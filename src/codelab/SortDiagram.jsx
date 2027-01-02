import React, { useLayoutEffect, useMemo, useRef } from 'react';
import './diagram.css';

/* Bars have identity: they travel between slots instead of changing height.
   Only transform/opacity animate, so the compositor does the work. */

// Give every slot an item. Changed slots claim first (so a shifted value
// slides); items left without a slot are "held" above the gap they left.
function reconcile(prev, values) {
  if (!prev || prev.length !== values.length) {
    return values.map((v, slot) => ({ id: slot, v, slot, held: false }));
  }
  const old = [];
  prev.forEach((it) => { if (!it.held) old[it.slot] = it.v; });
  const changed = (s) => old[s] !== values[s];
  const free = new Set(prev);
  const taken = new Array(values.length);
  const claim = (s) => {
    let best = null;
    let cost = Infinity;
    free.forEach((it) => {
      if (it.v !== values[s]) return;
      const c = Math.abs(it.slot - s) + (changed(it.slot) ? 0 : 1000);
      if (c < cost) { best = it; cost = c; }
    });
    if (best) { free.delete(best); taken[s] = best; }
  };
  values.forEach((_, s) => { if (changed(s)) claim(s); });
  values.forEach((_, s) => { if (!changed(s)) claim(s); });

  const next = new Map();
  taken.forEach((it, s) => it && next.set(it.id, { ...it, slot: s, held: false }));
  const gaps = values.map((_, s) => s).filter((s) => !taken[s]);
  free.forEach((it) => next.set(it.id, { ...it, slot: gaps.shift() ?? it.slot, held: true }));
  // keep DOM order stable so running transitions are never interrupted
  const out = prev.map((it) => next.get(it.id));
  return out;
}

function stateOf(slot, frame) {
  if (!frame) return '';
  const ind = frame.indices || {};
  const range = frame.range || ind.range;
  if (ind.found === slot) return 'done';
  if (frame.sorted?.includes(slot)) return 'done';
  if (ind.pivot === slot || (ind.pivot === true && ind.j === slot)) return 'pivot';
  if (ind.j === slot || ind.k === slot) return 'active';
  if (range) return slot >= range[0] && slot <= range[1] ? '' : 'dim';
  return '';
}

export default function SortDiagram({ values, frame, duration }) {
  const itemsRef = useRef(null);
  const nodes = useRef(new Map());
  const lastSlot = useRef(new Map());

  const items = useMemo(() => {
    const next = reconcile(frame ? itemsRef.current : null, values);
    itemsRef.current = next;
    return next;
  }, [values, frame]);

  const n = items.length;
  const max = Math.max(...values, ...items.map((it) => it.v), 10);
  const labels = n <= 30;
  const ms = n > 60 ? 0 : duration;

  // arc: rightward bars pass over, leftward bars dip under
  useLayoutEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    items.forEach((it) => {
      const from = lastSlot.current.get(it.id);
      lastSlot.current.set(it.id, it.slot);
      const el = nodes.current.get(it.id);
      if (still || !ms || !el?.animate || from == null || from === it.slot) return;
      const y = it.slot > from ? -18 : 9;
      el.animate(
        [{ transform: 'translateY(0)' }, { transform: `translateY(${y}px)` }, { transform: 'translateY(0)' }],
        { duration: ms, easing: 'ease-in-out' },
      );
    });
  }, [items, ms]);

  return (
    <div className="sd card" style={{ '--ms': `${ms}ms` }} aria-hidden="true">
      <div className="sd-stage">
        {items.map((it) => {
          const h = it.v / max;
          return (
            <div
              key={it.id}
              className={`sd-col ${it.held ? 'held' : stateOf(it.slot, frame)}`}
              style={{ width: `${100 / n}%`, transform: `translate(${it.slot * 100}%, ${it.held ? -34 : 0}%)` }}
            >
              <div className="sd-lift" ref={(el) => (el ? nodes.current.set(it.id, el) : nodes.current.delete(it.id))}>
                <div className="sd-bar" style={{ transform: `scaleY(${h})` }} />
                {labels && (
                  <div className="sd-value" style={{ transform: `translateY(${(1 - h) * 100}%)` }}><span>{it.v}</span></div>
                )}
              </div>
              {labels && !it.held && <span className="sd-index">{it.slot}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
