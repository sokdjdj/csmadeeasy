import React, { useEffect, useRef, useState } from 'react';
import { bstOp, heapOp, avlOp } from './treeOps.js';
import { usePlayer } from './usePlayer.js';
import Transport from './Transport.jsx';
import './graph.css';

const OPS = { bst: bstOp, avl: avlOp, heap: heapOp };

const run = (gen) => {
  const frames = [];
  let r = gen.next();
  for (; !r.done; r = gen.next()) frames.push(r.value);
  return [frames, r.value];
};
const build = (op, empty) => [50, 30, 70, 20, 40, 60, 80].reduce((s, v) => run(op(s, 'insert', v))[1], empty);

// BST: x from in-order position, y from depth. Heap: complete-tree positions.
function layout(frame) {
  const out = [];
  if (frame.heap) {
    frame.heap.forEach((v, i) => {
      const d = Math.floor(Math.log2(i + 1));
      out.push({ key: i, v, x: ((i - 2 ** d + 1.5) * 100) / 2 ** d, y: 7 + d * 12, parent: i ? (i - 1) >> 1 : null });
    });
    return out;
  }
  const walk = (n, d, parent) => {
    if (!n) return;
    walk(n.left, d + 1, n.id);
    out.push({ key: n.id, v: n.v, y: 7 + d * 9, parent });
    walk(n.right, d + 1, n.id);
  };
  walk(frame.root, 0, null);
  out.forEach((n, i) => { n.x = ((i + 0.5) * 100) / out.length; });
  return out;
}

export default function TreeOpsLab() {
  const [kind, setKind] = useState('bst');
  const [value, setValue] = useState(45);
  const [frames, setFrames] = useState([]);
  const state = useRef({ bst: build(bstOp, null), avl: build(avlOp, null), heap: build(heapOp, []) });
  const framesRef = useRef(frames);
  framesRef.current = frames;
  const { playing, stepIdx, setStepIdx, play, step, stepBack, stop } = usePlayer({
    framesRef, render: () => {}, getSpeed: () => 3,
  });

  const idle = kind === 'heap' ? { heap: state.current.heap, hl: [] } : { root: state.current[kind], hl: [] };
  const frame = frames[Math.min(stepIdx, frames.length - 1)] || idle;

  function apply(op) {
    stop();
    const v = Math.min(99, Math.max(1, Math.round(value) || 1));
    if (op === 'insert' && kind === 'heap' && state.current.heap.length >= 31) return;
    const [next, result] = run(OPS[kind](state.current[kind], op, v));
    state.current[kind] = result;
    framesRef.current = next;
    setFrames(next);
    setStepIdx(0);
  }

  // start after the render, so a stop() in the same click has taken effect
  useEffect(() => { if (frames.length) play(); }, [frames, play]);

  const nodes = layout(frame);
  const at = new Map(nodes.map((n) => [n.key, n]));
  const height = Math.max(62, ...nodes.map((n) => n.y + 7));
  const ops = kind !== 'heap' ? ['insert', 'search', 'delete'] : ['insert', 'remove max'];

  return (
    <div className="array-lab">
      <div className="algo-tabs">
        {[['bst', 'Binary search tree'], ['avl', 'AVL tree'], ['heap', 'Max-heap']].map(([id, label]) => (
          <button key={id} className={`algo-tab${kind === id ? ' active' : ''}`}
            onClick={() => { stop(); setFrames([]); setStepIdx(0); setKind(id); }}>{label}</button>
        ))}
      </div>
      <div className="algo-tabs">
        <input className="algo-tab" type="number" min={1} max={99} value={value} aria-label="Value"
          onChange={(e) => setValue(e.target.value)} />
        {ops.map((op) => <button key={op} className="btn btn-ghost" onClick={() => apply(op)}>{op}</button>)}
        {playing && <button className="btn btn-primary" onClick={stop}>Pause</button>}
      </div>
      <div className="graph-viz card">
        <svg viewBox={`0 0 100 ${height}`} className="gd">
          {nodes.map((n) => at.has(n.parent) && (
            <line key={`e${n.key}`} className="tedge" x1={at.get(n.parent).x} y1={at.get(n.parent).y} x2={n.x} y2={n.y} />
          ))}
          {nodes.map((n) => (
            <g key={n.key} className={`tnode${frame.hl.includes(n.key) ? ' hl' : ''}`}
              style={{ transform: `translate(${n.x}px, ${n.y}px)`, transition: 'transform 450ms var(--ease-out)' }}>
              <circle r={2.8} />
              <text className="gd-name" y={1}>{n.v}</text>
            </g>
          ))}
        </svg>
        {kind === 'heap' && <p className="tree-visited">array: [{(frame.heap || []).join(', ')}]</p>}
      </div>
      <Transport total={frames.length} current={stepIdx} playing={playing} onSeek={setStepIdx}
        onPlay={play} onPause={stop} onStep={step} onBack={stepBack} />
      <p className="viz-note" role="status">{frame.note || 'Pick a value and an operation.'}</p>
    </div>
  );
}
