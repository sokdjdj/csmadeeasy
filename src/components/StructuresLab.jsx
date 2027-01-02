import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { stackFrames2, queueFrames2 } from '../codelab/algorithms.js';
import { usePlayer } from '../codelab/usePlayer.js';
import Transport from '../codelab/Transport.jsx';
import { useFlip } from '../codelab/useFlip.js';
import AlgorithmGuide from './AlgorithmGuide.jsx';
import StepList from './StepList.jsx';
import './StructuresLab.css';

const DEMO_OPS = [
  { type: 'push', value: 3 }, { type: 'push', value: 7 }, { type: 'push', value: 12 },
  { type: 'pop' }, { type: 'push', value: 5 }, { type: 'pop' }, { type: 'pop' }, { type: 'pop' }, { type: 'pop' },
];

export default function StructuresLab({ mode }) {
  // mode: 'stack' | 'queue'
  const isStack = mode === 'stack';
  // the demo is written as push/pop; a queue calls these offer/poll
  const [ops, setOps] = useState(() => (isStack ? DEMO_OPS
    : DEMO_OPS.map((o) => ({ ...o, type: o.type === 'push' ? 'offer' : 'poll' }))));
  const [frame, setFrame] = useState(null);
  const [speed, setSpeed] = useState(4);
  const [pushValue, setPushValue] = useState(9);
  const framesRef = useRef([]);
  const flipRef = useFlip();

  const verb = {
    add: isStack ? 'push' : 'offer',
    remove: isStack ? 'pop' : 'poll',
  };

  const render = useCallback(() => {}, []);
  const { playing, stepIdx, setStepIdx, play, step, stepBack, stop } = usePlayer({
    framesRef, render, getSpeed: () => speed,
  });

  // frame state follows the player's step index
  useEffect(() => {
    const frames = framesRef.current;
    if (frames.length > 0 && stepIdx < frames.length) {
      setFrame(frames[stepIdx]);
    }
  }, [stepIdx]);

  function ensureFrames() {
    if (framesRef.current.length === 0) {
      framesRef.current = Array.from(
        isStack ? stackFrames2(ops) : queueFrames2(ops)
      );
      setFrame(framesRef.current[0]);
      setStepIdx(0);
    }
  }

  function handlePlay() { ensureFrames(); play(); }
  function handleStep() { stop(); ensureFrames(); step(); }
  function handleBack() { stop(); ensureFrames(); stepBack(); }

  // a genuinely random operation sequence: mixed adds/removes with
  // varied values, sized 6-12, guaranteed to include at least one remove
  function randomizeOps() {
    stop();
    framesRef.current = [];
    setFrame(null);
    setStepIdx(0);
    const count = 6 + Math.floor(Math.random() * 7);   // 6..12 ops
    const ops = [];
    let adds = 0;
    for (let i = 0; i < count; i++) {
      // favour adds early so removes have something to work on
      const wantAdd = adds === 0 || Math.random() < (i < count / 2 ? 0.7 : 0.35);
      if (wantAdd) {
        ops.push({ type: verb.add, value: 1 + Math.floor(Math.random() * 99) });
        adds++;
      } else {
        ops.push({ type: verb.remove });
      }
    }
    setOps(ops);
  }

  function appendOp() {
    stop();
    framesRef.current = [];
    setFrame(null);
    setStepIdx(0);
    setOps((o) => [...o, { type: verb.add, value: pushValue }]);
  }

  function appendPop() {
    stop();
    framesRef.current = [];
    setFrame(null);
    setStepIdx(0);
    setOps((o) => [...o, { type: verb.remove }]);
  }

  function clearOps() {
    stop();
    framesRef.current = [];
    setFrame(null);
    setStepIdx(0);
    setOps([]);
  }

  const items = frame ? (frame.stack || frame.queue || []) : [];
  const totalFrames = framesRef.current.length;
  const hasOps = ops.length > 0;

  return (
    <div className="struct-lab">
      <p className="algo-blurb">
        {isStack
          ? <><strong>Stack — LIFO.</strong> push() drops an element on top; pop() takes whichever element is on top. The last one in is the first one out — like a stack of plates.</>
          : <><strong>Queue — FIFO.</strong> offer() joins at the back; poll() leaves from the front. The first one in is the first one out — like a shop counter queue.</>}
      </p>

      <div className="lab-controls card">
        <label className="lab-control">
          <span className="lab-label">Value</span>
          <input
            type="number" value={pushValue}
            onChange={(e) => setPushValue(Number(e.target.value) || 0)}
            className="struct-value-input"
            aria-label="Value to push or offer"
          />
        </label>
        <div className="lab-buttons">
          <button className="btn btn-ghost" onClick={appendOp} disabled={playing}>
            {`${verb.add}(${pushValue})`}
          </button>
          <button className="btn btn-ghost" onClick={appendPop} disabled={playing}>
            {`${verb.remove}()`}
          </button>
        </div>
        <label className="lab-control">
          <span className="lab-label">Speed: {speed === 1 ? 'slow-mo' : speed}</span>
          <input type="range" min={1} max={10} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} aria-label="Playback speed" />
        </label>
        <div className="lab-buttons">
          <button className="btn btn-ghost" onClick={randomizeOps} disabled={playing}>
            Random ops
          </button>
          {playing
            ? <button className="btn btn-primary" onClick={stop}>Pause</button>
            : <button className="btn btn-primary" onClick={handlePlay} disabled={!hasOps}>Play</button>}
          <button className="btn btn-ghost" onClick={handleBack} disabled={!hasOps || stepIdx === 0}>← Back</button>
          <button className="btn btn-ghost" onClick={handleStep} disabled={!hasOps}>Step →</button>
          <button className="btn btn-ghost" onClick={clearOps}>Clear ops</button>
        </div>
      </div>

      <div ref={flipRef} className="struct-viz card" aria-hidden="true">
        {items.length === 0 && (
          <p className="struct-empty">
            {hasOps
              ? (frame ? 'empty — the next remove would underflow' : 'ready — press Play or Step')
              : 'no operations yet — add some with the buttons above'}
          </p>
        )}
        {isStack ? (
          <div className="stack-column">
            {items.map((v, i) => (
              <div key={i} className={`struct-cell${i === items.length - 1 ? ' top' : ''}`}>
                {v}
                {i === items.length - 1 && <span className="struct-tag">top</span>}
              </div>
            ))}
            <div className="struct-base" />
          </div>
        ) : (
          <div className="queue-row">
            <span className="queue-end front">front →</span>
            {items.map((v, i) => (
              <div key={`${v}-${items.slice(i).filter((x) => x === v).length}`} data-flip={`${v}-${items.slice(i).filter((x) => x === v).length}`} className={`struct-cell${i === 0 ? ' leaving' : ''}`}>{v}</div>
            ))}
            {items.length === 0 && hasOps && <span className="queue-gap"> </span>}
            <span className="queue-end back">← back</span>
          </div>
        )}
      </div>

      <Transport total={framesRef.current.length} current={stepIdx} playing={playing} onSeek={setStepIdx}
        onPlay={hasOps ? handlePlay : undefined} onPause={stop} onStep={hasOps ? handleStep : undefined} onBack={hasOps ? handleBack : undefined} />

      <div className="viz-status">
        <p className="viz-note" role="status" aria-live="polite">
          {frame
            ? frame.note
            : hasOps
              ? `${ops.length} operations queued — press Play, or Step through them one at a time.`
              : 'Add operations above to build your own sequence.'}
        </p>
        {totalFrames > 0 && (
          <p className="viz-stats">step {Math.min(stepIdx + 1, totalFrames)} of {totalFrames}</p>
        )}
      </div>

      {framesRef.current.length > 0 && framesRef.current.length <= 40 && (
        <StepList
          steps={framesRef.current}
          current={stepIdx}
          onJump={(idx) => { stop(); setStepIdx(idx); }}
        />
      )}

      <AlgorithmGuide
        title={isStack ? 'How a stack works — the ideas and the code' : 'How a queue works — the ideas and the code'}
        explain={isStack
          ? [
            'A stack allows work at ONE end only — the top. push() puts a value on the top; pop() takes the value at the top. The last value in is the first out (LIFO), which is why the bottom value waits longest. push and pop are both O(1) — nothing needs to shift.',
            'In the course, stacks are the natural shape for reversal (reverse a string by pushing every character then popping them), for undo-style backtracking, and for the recursion call stack itself — every method call is a push, every return a pop.',
          ]
          : [
            'A queue allows work at BOTH ends, but each end does one job: offer() joins at the back, poll() leaves from the front. The first value in is the first out (FIFO) — arrival order is service order, exactly like a shop counter line.',
            'In the course, queues model anything fair and ordered: printer jobs, customer service, breadth-first search (the frontier of discovered-but-unprocessed nodes is a queue). Contrast with the stack: same operations count, opposite discipline.',
          ]}
        code={isStack
          ? `import java.util.Stack;

Stack<Integer> stack = new Stack<Integer>();

stack.push(3);          // [3]
stack.push(7);          // [3, 7]      7 is now the top
stack.push(12);         // [3, 7, 12]

int top = stack.pop();  // removes 12 - returns 12
int peek = stack.peek();// looks at 7, does NOT remove
System.out.println(stack); // [3, 7]

// classic use: reverse a string
// push every char, then pop them all back out`
          : `import java.util.LinkedList;
import java.util.Queue;

Queue<Integer> queue = new LinkedList<Integer>();

queue.offer(3);         // [3]
queue.offer(7);         // [3, 7]       7 at the back
queue.offer(12);        // [3, 7, 12]

int front = queue.poll(); // removes 3 - returns 3
System.out.println(queue); // [7, 12]

// poll() on an empty queue returns null
// classic use: process items in arrival order`}
      />
    </div>
  );
}
