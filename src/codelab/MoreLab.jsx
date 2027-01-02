import React, { useMemo, useRef, useState } from 'react';
import { bubbleSortFrames, mergeSortFrames } from './algorithms.js';
import { postfixFrames, bracketFrames, fibFrames } from './moreOps.js';
import { usePlayer } from './usePlayer.js';
import Transport from './Transport.jsx';

const DEMOS = {
  Postfix: { input: '5 3 + 2 *', run: postfixFrames },
  Brackets: { input: '{[()()]}', run: bracketFrames },
  Fibonacci: { input: '5', run: (s) => fibFrames(s, false) },
  'Fibonacci with memo': { input: '5', run: (s) => fibFrames(s, true) },
};

function Stepper({ demo }) {
  const [input, setInput] = useState(demo.input);
  const frames = useMemo(() => demo.run(input), [demo, input]);
  const framesRef = useRef(frames);
  framesRef.current = frames;
  const { playing, stepIdx, setStepIdx, play, step, stepBack, stop } = usePlayer({
    framesRef, render: () => {}, getSpeed: () => 3,
  });
  const f = frames[Math.min(stepIdx, frames.length - 1)];
  return (
    <div className="array-lab">
      <div className="algo-tabs">
        <input className="algo-tab" value={input} aria-label="Input"
          onChange={(e) => { stop(); setStepIdx(0); setInput(e.target.value); }} />
        <button className="btn btn-primary" onClick={playing ? stop : play}>{playing ? 'Pause' : 'Play'}</button>
      </div>
      <div className="card" style={{ minHeight: 280, display: 'flex', flexDirection: 'column-reverse', alignItems: 'center', gap: 4 }}>
        {f.stack.map((v, i) => <div key={i} className="algo-tab active">{v}</div>)}
      </div>
      <Transport total={frames.length} current={stepIdx} playing={playing} onSeek={setStepIdx}
        onPlay={play} onPause={stop} onStep={step} onBack={stepBack} />
      <p className="viz-note" role="status">{f.note}</p>
    </div>
  );
}

function Growth() {
  const rows = useMemo(() => [10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((n) => {
    const a = Array.from({ length: n }, (_, i) => (i * 37) % n); // same shuffle every visit
    const count = (gen) => [...gen(a)].at(-1).stats.comparisons;
    return [n, count(bubbleSortFrames), count(mergeSortFrames)];
  }), []);
  const top = Math.max(...rows.map((r) => r[1]));
  const line = (col) => rows.map((r) => `${r[0]},${60 - (r[col] / top) * 55}`).join(' ');
  return (
    <div className="card">
      <svg viewBox="0 0 110 70" style={{ width: '100%' }} role="img" aria-label="Comparisons against input size">
        <path d="M10 5V60H100" fill="none" stroke="#8899a6" strokeWidth=".4" />
        <polyline points={line(1)} fill="none" stroke="#fc6255" strokeWidth=".8" />
        <polyline points={line(2)} fill="none" stroke="#58c4dd" strokeWidth=".8" />
        <g fill="#ece6e2" fontSize="3">
          <text x="12" y="8">{top} comparisons</text><text x="90" y="65">n = 100</text>
          <text x="75" y="12" fill="#fc6255">bubble sort</text><text x="75" y="55" fill="#58c4dd">merge sort</text>
        </g>
      </svg>
    </div>
  );
}

export default function MoreLab() {
  const [tab, setTab] = useState('Postfix');
  return (
    <div className="array-lab">
      <div className="algo-tabs">
        {[...Object.keys(DEMOS), 'Growth chart'].map((t) => (
          <button key={t} className={`algo-tab${t === tab ? ' active' : ''}`} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>
      {DEMOS[tab] ? <Stepper key={tab} demo={DEMOS[tab]} /> : <Growth />}
    </div>
  );
}
