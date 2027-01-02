import React, { useCallback, useEffect, useRef, useState } from 'react';
import { hashFrames, lruFrames } from '../codelab/algorithms.js';
import { usePlayer } from '../codelab/usePlayer.js';
import Transport from '../codelab/Transport.jsx';
import { useFlip } from '../codelab/useFlip.js';
import AlgorithmGuide from './AlgorithmGuide.jsx';
import StepList from './StepList.jsx';
import './ExtrasLab.css';

const HASH_DEMO = [
  { type: 'put', key: 7, value: 70 }, { type: 'put', key: 12, value: 120 },
  { type: 'put', key: 17, value: 170 }, { type: 'get', key: 12 },
  { type: 'put', key: 12, value: 999 }, { type: 'get', key: 3 },
  { type: 'remove', key: 17 }, { type: 'put', key: 22, value: 220 },
];

const LRU_DEMO = [
  { type: 'put', key: 1, value: 10 }, { type: 'put', key: 2, value: 20 },
  { type: 'put', key: 3, value: 30 }, { type: 'get', key: 1 },
  { type: 'put', key: 4, value: 40 }, { type: 'get', key: 2 },
  { type: 'put', key: 5, value: 50 }, { type: 'get', key: 1 },
];

export default function ExtrasLab({ mode }) {
  // mode: 'hash' | 'lru'
  const isHash = mode === 'hash';
  const [ops, setOps] = useState(isHash ? HASH_DEMO : LRU_DEMO);
  const [size, setSize] = useState(isHash ? 5 : 3);
  const [speed, setSpeed] = useState(4);
  const [frame, setFrame] = useState(null);
  const [input, setInput] = useState({ key: 8, value: 80 });
  const framesRef = useRef([]);
  const flipRef = useFlip();

  const render = useCallback(() => {}, []);
  const { playing, stepIdx, setStepIdx, play, step, stepBack, stop } = usePlayer({
    framesRef, render, getSpeed: () => speed,
  });

  useEffect(() => {
    const frames = framesRef.current;
    if (frames.length > 0 && stepIdx < frames.length) {
      setFrame(frames[stepIdx]);
    }
  }, [stepIdx]);

  function buildFrames() {
    return Array.from(isHash ? hashFrames(ops, size) : lruFrames(ops, size));
  }

  function ensureFrames() {
    if (framesRef.current.length === 0) {
      framesRef.current = buildFrames();
      setFrame(framesRef.current[0]);
      setStepIdx(0);
    }
  }

  function handlePlay() { ensureFrames(); play(); }
  function handleStep() { stop(); ensureFrames(); step(); }
  function handleBack() { stop(); ensureFrames(); stepBack(); }

  function clearFrames() {
    stop();
    framesRef.current = [];
    setFrame(null);
    setStepIdx(0);
  }

  function addOp(type) {
    clearFrames();
    setOps((o) => [...o, { type, key: input.key, value: input.value }]);
  }

  function randomize() {
    clearFrames();
    const count = 6 + Math.floor(Math.random() * 5);   // 6..10
    const out = [];
    for (let i = 0; i < count; i++) {
      const type = Math.random() < 0.65 ? 'put' : 'get';
      out.push({ type, key: 1 + Math.floor(Math.random() * 20), value: Math.floor(Math.random() * 90) + 10 });
    }
    setOps(out);
  }

  function resetDemo() {
    clearFrames();
    setOps(isHash ? HASH_DEMO : LRU_DEMO);
    setSize(isHash ? 5 : 3);
  }

  const f = frame;
  const total = framesRef.current.length;

  return (
    <div className="extras-lab">
      <p className="algo-blurb">
        {isHash
          ? <><strong>Hash table with chaining.</strong> hash(key) % buckets picks a bucket instantly — no searching. When two keys land in the same bucket (a <em>collision</em>), they share a chain. Great distribution = O(1); everything colliding = a linked list.</>
          : <><strong>LRU cache.</strong> A fixed-capacity store that remembers the most recently USED entries and forgets the least recently used one when full. Every get and put moves its key to the front; the back is always next to be evicted.</>}
      </p>

      <div className="lab-controls card">
        <label className="lab-control">
          <span className="lab-label">Key</span>
          <input type="number" className="struct-value-input" value={input.key}
            onChange={(e) => setInput((v) => ({ ...v, key: Number(e.target.value) || 0 }))}
            aria-label="Key" />
        </label>
        <label className="lab-control">
          <span className="lab-label">Value</span>
          <input type="number" className="struct-value-input" value={input.value}
            onChange={(e) => setInput((v) => ({ ...v, value: Number(e.target.value) || 0 }))}
            aria-label="Value" />
        </label>
        <div className="lab-buttons">
          <button className="btn btn-ghost" onClick={() => addOp('put')} disabled={playing}>put()</button>
          <button className="btn btn-ghost" onClick={() => addOp('get')} disabled={playing}>get()</button>
          {isHash && <button className="btn btn-ghost" onClick={() => addOp('remove')} disabled={playing}>remove()</button>}
        </div>
        <label className="lab-control">
          <span className="lab-label">{isHash ? 'Buckets' : 'Capacity'}: {size}</span>
          <input type="range" min={isHash ? 3 : 2} max={isHash ? 11 : 6} value={size}
            onChange={(e) => { setSize(Number(e.target.value)); clearFrames(); }}
            disabled={playing} aria-label={isHash ? 'Number of buckets' : 'Cache capacity'} />
        </label>
        <label className="lab-control">
          <span className="lab-label">Speed: {speed === 1 ? 'slow-mo' : speed}</span>
          <input type="range" min={1} max={10} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} aria-label="Playback speed" />
        </label>
        <div className="lab-buttons">
          <button className="btn btn-ghost" onClick={randomize} disabled={playing}>Random ops</button>
          {playing
            ? <button className="btn btn-primary" onClick={stop}>Pause</button>
            : <button className="btn btn-primary" onClick={handlePlay}>Play</button>}
          <button className="btn btn-ghost" onClick={handleBack} disabled={stepIdx === 0}>← Back</button>
          <button className="btn btn-ghost" onClick={handleStep}>Step →</button>
          <button className="btn btn-ghost" onClick={resetDemo}>Reset</button>
        </div>
      </div>

      <div className="extras-viz card" aria-hidden="true">
        {isHash ? (
          <div ref={flipRef} className="hash-rows">
            {(f?.buckets || Array.from({ length: size }, () => [])).map((chain, b) => {
              const active = f && f.hashCol === b;
              return (
                <div key={b} className={`hash-row${active ? ' active' : ''}`}>
                  <span className="hash-bucket">{b}</span>
                  <span className="hash-arrow">→</span>
                  {chain.length === 0 && <span className="hash-empty">∅</span>}
                  {chain.map((e, i) => (
                    <span key={e.key} data-flip={e.key} className={`hash-cell${active && f.keyCol === e.key ? ' key' : ''}`}>
                      {e.key}:{e.value}
                      {i < chain.length - 1 && <span className="hash-next">→</span>}
                    </span>
                  ))}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="lru-wrap">
            <p className="lru-ends"><span className="lru-tag mru">most recent</span><span className="lru-tag lruv">least recent (evicted next)</span></p>
            <div ref={flipRef} className="lru-row">
              {(f?.entries || []).map((e, i) => (
                <div key={e.key} data-flip={e.key} className={`lru-cell${i === 0 ? ' front' : ''}${f?.hit === true && i === 0 ? ' hit' : ''}`}>
                  <span className="lru-key">{e.key}</span>
                  <span className="lru-value">{e.value}</span>
                </div>
              ))}
              {(f?.entries || []).length === 0 && <span className="hash-empty">empty cache</span>}
              <span className="lru-slots">
                {Array.from({ length: Math.max(0, size - (f?.entries || []).length) }).map((_, i) => (
                  <span key={i} className="lru-slot" />
                ))}
              </span>
            </div>
          </div>
        )}
      </div>

      <Transport total={framesRef.current.length} current={stepIdx} playing={playing} onSeek={setStepIdx}
        onPlay={handlePlay} onPause={stop} onStep={handleStep} onBack={handleBack} />

      <div className="viz-status">
        <p className="viz-note" role="status" aria-live="polite">
          {f ? f.note : `${ops.length} operations queued — press Play, or Step through them.`}
        </p>
        {total > 0 && <p className="viz-stats">step {Math.min(stepIdx + 1, total)} of {total}</p>}
      </div>

      {total > 0 && total <= 40 && (
        <StepList steps={framesRef.current} current={stepIdx} onJump={(idx) => { stop(); setStepIdx(idx); }} />
      )}

      <AlgorithmGuide
        title={isHash ? 'Hash tables — the ideas and the code' : 'LRU cache — the ideas and the code'}
        explain={isHash
          ? [
            'A hash table turns a key directly into a storage location: hash(key) % numberOfBuckets. That single arithmetic step is why lookups average O(1) — no scanning, no sorting. Java\'s HashMap and HashSet are built exactly this way, and it is the backbone of every database index and cache.',
            'Collisions are inevitable (more keys than buckets, or unlucky hashes). Chaining handles them: each bucket holds a small list, and operations walk only that list. Performance depends on the LOAD FACTOR (entries / buckets) — keep it low and chains stay short. A terrible hash that sends everything to one bucket degrades the table into a linked list: O(n).',
          ]
          : [
            'An LRU (Least Recently Used) cache answers a question every system faces: with room for only K items, which do you keep? LRU keeps the ones touched most recently — the ones most likely to be touched again. CPUs use it for memory pages, browsers for images, databases for query results. When the cache is full, the entry at the BACK (untouched the longest) is evicted to make room.',
            'The order is the whole data structure: every get or put moves its key to the FRONT, so recency is always the position. Real implementations (Java\'s LinkedHashMap) use a doubly-linked list threaded through a hash map for O(1) everything — the hash map finds the entry, the links move it.',
          ]}
        code={isHash
          ? `// a minimal hash table with chaining
class HashTable {
    private class Entry { int key, value; Entry next; }

    private Entry[] buckets = new Entry[11];   // prime-ish size

    private int hash(int key) {
        return Math.abs(key) % buckets.length;
    }

    void put(int key, int value) {
        int b = hash(key);
        for (Entry e = buckets[b]; e != null; e = e.next)
            if (e.key == key) { e.value = value; return; }  // update
        Entry n = new Entry();               // prepend to chain
        n.key = key; n.value = value;
        n.next = buckets[b];
        buckets[b] = n;
    }

    Integer get(int key) {                   // null if absent
        for (Entry e = buckets[hash(key)]; e != null; e = e.next)
            if (e.key == key) return e.value;
        return null;
    }
}`
          : `// LRU cache via LinkedHashMap (the Java way)
import java.util.LinkedHashMap;

class LRUCache<K, V> extends LinkedHashMap<K, V> {
    private final int capacity;

    LRUCache(int capacity) {
        super(capacity, 0.75f, true);   // true = access-order
        this.capacity = capacity;
    }

    @Override
    protected boolean removeEldestEntry(
            java.util.Map.Entry<K, V> eldest) {
        return size() > capacity;       // auto-evict the LRU
    }
}

LRUCache<Integer, Integer> cache = new LRUCache<>(3);
cache.put(1, 10);
cache.put(2, 20);
cache.put(3, 30);
cache.get(1);        // 1 becomes most recent
cache.put(4, 40);    // FULL: evicts 2 (least recent)
cache.get(2);        // null — gone`}
      />
    </div>
  );
}
