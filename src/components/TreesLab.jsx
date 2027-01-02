import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { bstFrames, traversalFrames, recursionFrames } from '../codelab/algorithms.js';
import { usePlayer } from '../codelab/usePlayer.js';
import Transport from '../codelab/Transport.jsx';
import AlgorithmGuide from './AlgorithmGuide.jsx';
import StepList from './StepList.jsx';
import './TreesLab.css';

const DEMO_VALUES = [50, 30, 70, 20, 40, 60, 80];

export default function TreesLab({ mode }) {
  // mode: 'tree' | 'recursion'
  const isTree = mode === 'tree';
  const [values, setValues] = useState(DEMO_VALUES);
  const [order, setOrder] = useState('in');
  const [recN, setRecN] = useState(4);
  const [frame, setFrame] = useState(null);
  const [speed, setSpeed] = useState(4);
  const framesRef = useRef([]);

  const render = useCallback(() => {}, []);
  const { playing, stepIdx, setStepIdx, play, step, stepBack, stop } = usePlayer({
    framesRef, render, getSpeed: () => speed,
  });

  const algoKey = isTree ? `tree-${order}-${values.join(',')}` : `rec-${recN}`;

  function buildFrames() {
    if (isTree) {
      // phase 1: build the BST insert by insert
      const built = Array.from(bstFrames(values));
      const doneNote = { ...built[built.length - 1] };
      // phase 2: traverse the finished tree
      const tree = doneNote.tree;
      const trav = tree ? Array.from(traversalFrames(tree, order)) : [];
      // divider frame between the phases so the narration is clear
      const divider = [{
        tree,
        highlight: [],
        note: `Tree complete — now walking it in ${order}-order.`,
      }];
      return [...built, ...divider, ...trav];
    }
    return Array.from(recursionFrames(Math.max(1, Math.min(8, recN))));
  }

  // frame state follows the player's step index
  useEffect(() => {
    const frames = framesRef.current;
    if (frames.length > 0 && stepIdx < frames.length) {
      setFrame(frames[stepIdx]);
    }
  }, [stepIdx]);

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

  function reset() {
    stop();
    framesRef.current = [];
    setFrame(null);
    setStepIdx(0);
  }

  // rebuild everything when the configuration changes
  const buildKeyRef = useRef(algoKey);
  useEffect(() => {
    if (buildKeyRef.current !== algoKey) {
      buildKeyRef.current = algoKey;
      reset();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [algoKey]);

  // random tree: varied SIZE (5-9 values) and values drawn from a wide
  // range, so shapes differ genuinely — balanced, lopsided, degenerate
  function randomizeTree() {
    reset();
    const size = 5 + Math.floor(Math.random() * 5);   // 5..9 values
    const pool = [];
    while (pool.length < size) {
      const v = Math.floor(Math.random() * 99) + 1;
      if (!pool.includes(v)) pool.push(v);
    }
    setValues(pool);
  }

  // layout the tree into positions once per frame
  const layout = useMemo(() => {
    if (!isTree || !frame?.tree) return null;
    const positions = {};
    let leafX = 0;
    function place(node, depth) {
      if (!node) return null;
      const left = place(node.left, depth + 1);
      const right = place(node.right, depth + 1);
      const x = left == null && right == null ? leafX++ : (left + right) / 2;
      positions[node.id] = { x, y: depth };
      return x;
    }
    place(frame.tree, 0);
    return positions;
  }, [isTree, frame]);

  const hl = new Set(frame?.highlight || []);
  const totalFrames = framesRef.current.length;
  // the tree's coordinate system, sized to its actual extent (never clips)
  const treeViewOf = useMemo(() => (layout ? treeView(layout) : null), [layout]);

  return (
    <div className="trees-lab">
      <p className="algo-blurb">
        {isTree
          ? <><strong>Binary search tree.</strong> Smaller values go left, larger go right — at every node. Watch each insert descend the tree, then a chosen traversal walks it. In-order on a BST always visits values in <strong>sorted order</strong>.</>
          : <><strong>Recursion and the call stack.</strong> Each call of factorial(n) pushes a frame onto the stack and waits for factorial(n−1). Watch the stack grow to the base case, then unwind as each frame computes its result and pops.</>}
      </p>

      <div className="lab-controls card">
        {isTree ? (
          <>
            <label className="lab-control">
              <span className="lab-label">Traversal</span>
              <select value={order} onChange={(e) => { setOrder(e.target.value); reset(); }}>
                <option value="in">in-order</option>
                <option value="pre">pre-order</option>
                <option value="post">post-order</option>
              </select>
            </label>
            <div className="lab-buttons">
              <button className="btn btn-ghost" onClick={randomizeTree}>Random tree</button>
            </div>
          </>
        ) : (
          <label className="lab-control">
            <span className="lab-label">factorial(n), n = {recN}</span>
            <input
              type="range" min={1} max={8} value={recN}
              onChange={(e) => setRecN(Number(e.target.value))}
              aria-label="Recursion depth"
            />
          </label>
        )}
        <label className="lab-control">
          <span className="lab-label">Speed: {speed === 1 ? 'slow-mo' : speed}</span>
          <input type="range" min={1} max={10} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} aria-label="Playback speed" />
        </label>
        <div className="lab-buttons">
          {playing
            ? <button className="btn btn-primary" onClick={stop}>Pause</button>
            : <button className="btn btn-primary" onClick={handlePlay}>Play</button>}
          <button className="btn btn-ghost" onClick={handleBack} disabled={stepIdx === 0}>← Back</button>
          <button className="btn btn-ghost" onClick={handleStep}>Step →</button>
          <button className="btn btn-ghost" onClick={reset}>Reset</button>
        </div>
      </div>

      {isTree ? (
        <div className="tree-viz card" aria-hidden="true">
          {layout && frame.tree && treeViewOf ? (
            <svg viewBox={treeViewOf.viewBox} className="tree-svg">
              {drawEdges(frame.tree, layout, treeViewOf)}
              {drawNodes(frame.tree, layout, hl, frame.visited, treeViewOf)}
            </svg>
          ) : (
            <p className="struct-empty">Press Play to build the tree, then watch the traversal.</p>
          )}
          {frame?.visited && frame.visited.length > 0 && (
            <p className="tree-visited">visited: {frame.visited.join(' → ')}</p>
          )}
        </div>
      ) : (
        <div className="recursion-viz card" aria-hidden="true">
          <div className="stack-column">
            {(frame?.stack || []).map((k, i) => (
              <div key={i} className={`struct-cell rec${i === (frame.stack.length - 1) ? ' top' : ''}`}>
                <span className="rec-frame">factorial({k})</span>
                <span className="rec-label">frame {i + 1}</span>
              </div>
            ))}
            {(!frame || frame.stack.length === 0) && (
              <p className="struct-empty">{frame ? 'call stack empty — recursion resolved' : 'call stack empty — press Play'}</p>
            )}
            <div className="struct-base" />
          </div>
          <div className="rec-side">
            {frame?.phase === 'base' && <p className="rec-note base">base case — no deeper</p>}
            {frame?.phase === 'return' && <p className="rec-note ret">returning — unwinding</p>}
            {frame?.phase === 'resume' && <p className="rec-note res">resumed with sub-result</p>}
          </div>
        </div>
      )}

      <Transport total={framesRef.current.length} current={stepIdx} playing={playing} onSeek={setStepIdx}
        onPlay={handlePlay} onPause={stop} onStep={handleStep} onBack={handleBack} />

      <div className="viz-status">
        <p className="viz-note" role="status" aria-live="polite">
          {frame ? frame.note : 'Press Play — or Step through one frame at a time.'}
        </p>
        {totalFrames > 0 && (
          <p className="viz-stats">step {Math.min(stepIdx + 1, totalFrames)} of {totalFrames}</p>
        )}
      </div>

      {totalFrames > 0 && totalFrames <= 40 && (
        <StepList
          steps={framesRef.current}
          current={stepIdx}
          onJump={(idx) => { stop(); setStepIdx(idx); }}
        />
      )}

      {isTree ? (
        <AlgorithmGuide
          title="Binary search trees — the ideas and the code"
          explain={[
            'A BST stores values so that at EVERY node, everything in the left subtree is smaller and everything in the right subtree is larger. Searching then discards half the tree at each step — the same halving idea as binary search. Insertion follows the same path a search would take, and lands the new value at the empty spot at the end of it.',
            'The three traversals differ only in WHEN the node itself is visited: pre-order (node, left, right), in-order (left, node, right), post-order (left, right, node). In-order on a BST always walks the values in sorted order — watch it happen above. The shape of the tree depends on insertion order: sorted input builds a degenerate line (O(n) search), random input builds a bushy tree (O(log n)).',
          ]}
          code={`class Node {
    int value;
    Node left, right;

    Node(int v) { value = v; }
}

// insert v into the subtree rooted at node
static Node insert(Node node, int v) {
    if (node == null)
        return new Node(v);          // empty spot found
    if (v < node.value)
        node.left = insert(node.left, v);
    else
        node.right = insert(node.right, v);
    return node;
}

// in-order traversal: left, node, right
static void inOrder(Node node) {
    if (node == null) return;
    inOrder(node.left);
    System.out.print(node.value + " ");
    inOrder(node.right);
}`}
        />
      ) : (
        <AlgorithmGuide
          title="Recursion and the call stack — the ideas and the code"
          explain={[
            'Every method call pushes a FRAME onto the call stack — its own copy of parameters and locals. A recursive method calls itself before its work is finished, so its frames stack up: factorial(4) waits on factorial(3), which waits on factorial(2)… until the BASE CASE returns without recursing. Then the stack unwinds in reverse: each resumed frame computes its result and pops.',
            'The two rules of every correct recursion: (1) a base case that returns without recursing — miss it and the stack grows until StackOverflowError; (2) every recursive call must move TOWARD the base case (a smaller argument, a smaller subtree). Recursion and iteration are equally powerful — use recursion when the data is recursive (trees, nested structures, divide-and-conquer like merge sort).',
          ]}
          code={`// the running example: factorial
static int factorial(int n) {
    if (n <= 1)
        return 1;                 // BASE CASE - no deeper call
    int sub = factorial(n - 1);   // frame pushed, waits here
    return n * sub;               // resumes after the pop
}

// how the stack behaves, frame by frame:
// push factorial(4) -> push factorial(3) -> push factorial(2) -> push factorial(1)
// factorial(1) returns 1          (base case)
// factorial(2) returns 2 * 1
// factorial(3) returns 3 * 2
// factorial(4) returns 4 * 6 = 24 (stack empty again)`}
        />
      )}
    </div>
  );
}

function drawEdges(node, pos, view) {
  const out = [];
  const { sx, sy } = view;
  function walk(n) {
    if (!n) return;
    const p = pos[n.id];
    for (const child of [n.left, n.right]) {
      if (child) {
        const c = pos[child.id];
        out.push(<line key={`${n.id}-${child.id}`} x1={sx(p.x)} y1={sy(p.y)} x2={sx(c.x)} y2={sy(c.y)} className="tedge" />);
        walk(child);
      }
    }
  }
  walk(node);
  return out;
}

function drawNodes(node, pos, hl, visited, view) {
  const out = [];
  const { sx, sy, r } = view;
  const visitedSet = new Set(visited || []);
  function walk(n) {
    if (!n) return;
    const p = pos[n.id];
    const cls = `tnode${hl.has(n.id) ? ' hl' : ''}${visitedSet.has(n.value) ? ' seen' : ''}`;
    out.push(
      <g key={n.id} className={cls} style={{ transform: `translate(${sx(p.x)}px, ${sy(p.y)}px)` }}>
        <circle r={r} />
        <text y={1.4} textAnchor="middle" className="tnode-label">{n.value}</text>
      </g>
    );
    walk(n.left);
    walk(n.right);
  }
  walk(node);
  return out;
}

/**
 * Compute the tree's coordinate system from its ACTUAL extent:
 * leaves = how many distinct leaf slots, depth = deepest level.
 * The viewBox adapts (with padding), so no node can ever clip off-screen,
 * whatever shape the random tree takes.
 */
function treeView(layout) {
  let leaves = 0;
  let depth = 0;
  for (const p of Object.values(layout)) {
    leaves = Math.max(leaves, p.x + 1);
    depth = Math.max(depth, p.y + 1);
  }
  leaves = Math.max(leaves, 1);
  depth = Math.max(depth, 1);

  const PAD = 6;                       // breathing room around the tree
  const COL = 14;                      // column width per leaf slot
  const ROW = 13;                      // row height per depth level
  const W = PAD * 2 + leaves * COL;
  const H = PAD * 2 + depth * ROW + 2;

  const sx = (x) => PAD + (x + 0.5) * COL;
  const sy = (y) => PAD + y * ROW;
  // node radius: fixed visual size relative to the column width
  const r = Math.min(4.4, COL / 2.6);

  return { sx, sy, r, viewBox: `0 0 ${W} ${H}`, W, H };
}
