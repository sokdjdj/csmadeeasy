import React, { useEffect, useRef, useState } from 'react';
import { listOp } from './listOps.js';
import { usePlayer } from './usePlayer.js';
import Transport from './Transport.jsx';
import './graph.css';

const SLOT = 13;

export default function ListLab() {
  const state = useRef([12, 7, 31].map((v, id) => ({ id, v })));
  const nextId = useRef(3);
  const [value, setValue] = useState(9);
  const [index, setIndex] = useState(1);
  const [frames, setFrames] = useState([]);
  const framesRef = useRef(frames);
  framesRef.current = frames;
  const { playing, stepIdx, setStepIdx, play, step, stepBack, stop } = usePlayer({
    framesRef, render: () => {}, getSpeed: () => 3,
  });
  useEffect(() => { if (frames.length) play(); }, [frames, play]);

  function apply(op) {
    stop();
    if (op === 'insert' && state.current.length >= 7) return;
    const gen = listOp(state.current, op, value, index, nextId.current++);
    const next = [];
    let r = gen.next();
    for (; !r.done; r = gen.next()) next.push(r.value);
    state.current = r.value;
    framesRef.current = next;
    setFrames(next);
    setStepIdx(0);
  }

  const f = frames[Math.min(stepIdx, frames.length - 1)] || { list: state.current };
  const p = f.pending;
  const x = (i) => 4 + i * SLOT;
  const nodes = f.list.map((n, i) => ({ ...n, x: x(i), y: 8, cls: f.hl === i ? ' hl' : '' }));
  if (p) nodes.push({ ...p.node, x: x(p.at), y: 24, cls: ' hl' });

  const arrows = [];
  f.list.forEach((n, i) => {
    if (i === f.list.length - 1) return;
    if (f.skip === i + 1 && i + 2 < f.list.length) arrows.push(`M${x(i) + 8} 8 Q${x(i + 1) + 4} -4 ${x(i + 2)} 10`);
    else if (f.skip === i + 1) return;
    else if (p?.prev && p.at === i + 1) arrows.push(`M${x(i) + 4} 12 L${x(p.at)} 26`);
    else arrows.push(`M${x(i) + 8} 12 H${x(i + 1)}`);
  });
  if (p?.next && p.at < f.list.length) arrows.push(`M${x(p.at) + 8} 26 L${x(p.at) + 4} 16`);

  return (
    <div className="array-lab">
      <div className="algo-tabs">
        <label className="lab-label">Value <input className="algo-tab" type="number" value={value}
          onChange={(e) => setValue(Number(e.target.value))} /></label>
        <label className="lab-label">Index <input className="algo-tab" type="number" min={0} value={index}
          onChange={(e) => setIndex(Number(e.target.value))} /></label>
        <button className="btn btn-ghost" onClick={() => apply('insert')}>Insert at index</button>
        <button className="btn btn-ghost" onClick={() => apply('delete')}>Delete value</button>
      </div>
      <div className="graph-viz card">
        <svg viewBox="0 0 100 34" style={{ width: '100%' }} className="cl-list">
          <defs>
            <marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto">
              <path d="M0 0L10 5L0 10z" fill="#58c4dd" />
            </marker>
          </defs>
          {arrows.map((d) => <path key={d} d={d} fill="none" stroke="#58c4dd" strokeWidth=".5" markerEnd="url(#tip)" />)}
          {nodes.map((n) => (
            <g key={n.id} className={`tnode${n.cls}`} style={{ transform: `translate(${n.x}px, ${n.y}px)` }}>
              <rect width="8" height="8" rx="1.5" fill="#101820" stroke={n.cls ? '#f4d345' : '#6a8797'} strokeWidth=".5" />
              <text x="4" y="5" textAnchor="middle" fill="#ece6e2" fontSize="3">{n.v}</text>
            </g>
          ))}
        </svg>
      </div>
      <Transport total={frames.length} current={stepIdx} playing={playing} onSeek={setStepIdx}
        onPlay={play} onPause={stop} onStep={step} onBack={stepBack} />
      <p className="viz-note" role="status">{f.note || 'Head is on the left. Pick an operation.'}</p>
    </div>
  );
}
