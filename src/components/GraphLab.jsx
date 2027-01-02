import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { dijkstraFrames, astarFrames, bfsFrames, dfsFrames } from '../codelab/algorithms.js';
import { usePlayer } from '../codelab/usePlayer.js';
import GraphDiagram from '../codelab/GraphDiagram.jsx';
import Compare from '../codelab/Compare.jsx';
import JavaTracePanel from './JavaTracePanel.jsx';
import { traceLine } from '../codelab/trace.js';
import Transport from '../codelab/Transport.jsx';
import AlgorithmGuide from './AlgorithmGuide.jsx';
import StepList from './StepList.jsx';
import './GraphLab.css';

// A real-life map: Malaysian cities. Node ids map to names; distances
// are stylised road costs — plausible, not geographic.
const CITY_NAMES = [
  'JB', 'Melaka', 'Seremban', 'KL', 'Kuantan', 'Ipoh', 'Penang',
  'Kota Bharu', 'Kuching', 'KK', 'Alor Setar', 'Kuala Terengganu',
];

function nameFor(id, mapKind) {
  if (mapKind === 'cities') return id < CITY_NAMES.length ? CITY_NAMES[id] : String(id);
  return String(id);
}

// ---- map 1: small, named cities (west coast + east coast) ----
function citiesGraph() {
  return {
    kind: 'cities',
    nodes: [0, 1, 2, 3, 4, 5, 6],
    edges: [
      { from: 0, to: 1, weight: 3 },
      { from: 0, to: 4, weight: 6 },
      { from: 1, to: 2, weight: 2 },
      { from: 2, to: 3, weight: 2 },
      { from: 2, to: 4, weight: 5 },
      { from: 3, to: 4, weight: 5 },
      { from: 3, to: 5, weight: 3 },
      { from: 4, to: 5, weight: 6 },
      { from: 5, to: 6, weight: 3 },
    ],
    pos: {
      0: { x: 90, y: 86 },
      1: { x: 64, y: 83 },
      2: { x: 50, y: 69 },
      3: { x: 37, y: 53 },
      4: { x: 76, y: 34 },
      5: { x: 24, y: 32 },
      6: { x: 10, y: 13 },
    },
  };
}

// ---- map 2: moderate — 12 nodes in a road-network layout (grid + diagonals),
// numbered, nodes at the edges AND forming connectors between them ----
function mediumGraph() {
  // 4 rows x 3 cols grid, jittered, with ring + inner connectors
  const nodes = [];
  const pos = {};
  const cols = 4, rows = 3;
  let id = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      nodes.push(id);
      pos[id] = { x: 10 + c * 24 + (r % 2) * 8, y: 18 + r * 32 };
      id++;
    }
  }
  const idx = (r, c) => r * cols + c;
  const edges = [];
  // horizontal roads
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols - 1; c++) {
      edges.push({ from: idx(r, c), to: idx(r, c + 1), weight: 2 + ((r * 3 + c) % 7) });
    }
  }
  // vertical roads
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols; c++) {
      edges.push({ from: idx(r, c), to: idx(r + 1, c), weight: 2 + ((r * 5 + c * 2) % 6) });
    }
  }
  // some diagonal expressways
  edges.push({ from: idx(0, 0), to: idx(1, 1), weight: 4 });
  edges.push({ from: idx(1, 1), to: idx(2, 2), weight: 5 });
  edges.push({ from: idx(0, 2), to: idx(1, 3), weight: 3 });
  return { kind: 'medium', nodes, edges, pos };
}

// ---- map 3: large — 30 nodes scattered across the canvas INCLUDING the
// middle (no circle), numbered, connected by nearby links ----
function largeGraph() {
  const nodes = [];
  const pos = {};
  // deterministic scatter: a jittered lattice with a hole pattern that
  // leaves room between nodes, 6 rows x 5 cols = 30, jitter varies per node
  const cols = 6, rows = 5;
  let id = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const jx = ((id * 17) % 9) - 4;
      const jy = ((id * 11) % 7) - 3;
      nodes.push(id);
      pos[id] = { x: 6 + c * 16 + (r % 2) * 7 + jx / 2, y: 10 + r * 20 + jy };
      id++;
    }
  }
  const idx = (r, c) => r * cols + c;
  const edges = [];
  const W = (a, b) => 1 + ((a * 3 + b * 5) % 9);
  // horizontal neighbours
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols - 1; c++) {
      edges.push({ from: idx(r, c), to: idx(r, c + 1), weight: W(r, c) });
    }
  }
  // vertical neighbours
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols; c++) {
      edges.push({ from: idx(r, c), to: idx(r + 1, c), weight: W(c + 2, r) });
    }
  }
  // diagonals through the middle so interior nodes are true connectors
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++) {
      if ((r + c) % 3 === 0) {
        edges.push({ from: idx(r, c), to: idx(r + 1, c + 1), weight: W(r + 1, c + 1) + 1 });
      }
      if ((r + c) % 4 === 1) {
        edges.push({ from: idx(r, c + 1), to: idx(r + 1, c), weight: W(c, r) + 2 });
      }
    }
  }
  return { kind: 'large', nodes, edges, pos };
}

const MAP_PRESETS = [
  { id: 'cities', label: 'Cities', make: citiesGraph, count: 7, description: '7 named cities — the friendly map' },
  { id: 'medium', label: 'Roads', make: mediumGraph, count: 12, description: '12 numbered junctions — grid + expressways' },
  { id: 'large', label: 'Network', make: largeGraph, count: 30, description: '30 nodes with interior connectors — watch the frontier flood' },
];

function defaultGraph() { return citiesGraph(); }

const DIJKSTRA_CODE = `public static int[] dijkstra(int[][] roads, int n, int source) {
    int[] dist = new int[n];          // best cost to each city
    int[] via = new int[n];           // predecessor on the best route
    boolean[] settled = new boolean[n];
    java.util.Arrays.fill(dist, Integer.MAX_VALUE);
    dist[source] = 0;

    for (int round = 0; round < n; round++) {
        // pick the unsettled city with the smallest distance
        int best = -1;
        for (int c = 0; c < n; c++) {
            if (!settled[c] && dist[c] < Integer.MAX_VALUE
                    && (best == -1 || dist[c] < dist[best])) {
                best = c;
            }
        }
        if (best == -1) break;        // remaining cities unreachable
        settled[best] = true;

        // relax every road out of it
        for (int to = 0; to < n; to++) {
            if (roads[best][to] == 0 || settled[to]) continue;
            int candidate = dist[best] + roads[best][to];
            if (candidate < dist[to]) {
                dist[to] = candidate;
                via[to] = best;
            }
        }
    }
    return dist;                      // (via[] rebuilds the route)
}`;

const ALGOS = {
  dijkstra: { name: 'Dijkstra', run: dijkstraFrames, code: DIJKSTRA_CODE,
    blurb: 'Settles the closest city first, then relaxes each road out of it.' },
  astar: { name: 'A* Search', run: astarFrames,
    blurb: 'Dijkstra with a sense of direction: expands the smallest f = g + h.',
    explain: ['g is the cost travelled so far. h estimates the cost still to go, here from straight-line distance. A* always expands the city with the smallest g + h.',
      'The route is optimal as long as h never overestimates. With h = 0, A* behaves exactly like Dijkstra.'],
    code: `open.add(source);
while (!open.isEmpty()) {
    int best = open.poll();          // smallest g + h
    if (best == target) break;
    closed[best] = true;
    for (Road r : roads[best]) {
        int cost = g[best] + r.weight;
        if (!closed[r.to] && cost < g[r.to]) {
            g[r.to] = cost;
            via[r.to] = best;
            open.remove(r.to);       // re-insert with new priority
            open.add(r.to);
        }
    }
}` },
  bfs: { name: 'BFS', run: bfsFrames,
    blurb: 'Explores level by level with a queue. Fewest roads, ignoring costs.',
    explain: ['A queue serves cities in the order they were discovered, so every city one road away is visited before any city two roads away.'],
    code: `Queue<Integer> q = new ArrayDeque<>();
q.offer(source); seen[source] = true;
while (!q.isEmpty()) {
    int city = q.poll();             // oldest first
    for (int next : roads[city])
        if (!seen[next]) { seen[next] = true; q.offer(next); }
}` },
  dfs: { name: 'DFS', run: dfsFrames,
    blurb: 'Follows one road as deep as it goes, then backtracks. Not a shortest path.',
    explain: ['Swap the queue for a stack and the newest discovery is explored first, so the search dives before it widens.'],
    code: `void dfs(int city) {                 // the call stack is the stack
    seen[city] = true;
    for (int next : roads[city])
        if (!seen[next]) dfs(next);
}` },
};

export default function GraphLab() {
  const [algo, setAlgo] = useState('dijkstra');
  const [mapKind, setMapKind] = useState('cities');
  const [graph, setGraph] = useState(defaultGraph);
  const [source, setSource] = useState(0);
  const [target, setTarget] = useState(6);
  const [speed, setSpeed] = useState(6);
  const [frame, setFrame] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [showTable, setShowTable] = useState(true);
  const framesRef = useRef([]);
  const [compare, setCompare] = useState(false);
  const [road, setRoad] = useState({ a: 0, b: 1, w: 4 });
  const svgRef = useRef(null);

  const map = MAP_PRESETS.find((m) => m.id === mapKind) || MAP_PRESETS[0];
  const name = (id) => nameFor(id, mapKind);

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
    const gen = ALGOS[algo].run(graph, source, target);
    return Array.from(gen);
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

  function resetAll() {
    clearFrames();
    setGraph(map.make());
    setSource(0);
    setTarget(map.count - 1);
  }

  function switchMap(kind) {
    const preset = MAP_PRESETS.find((m) => m.id === kind);
    clearFrames();
    setSelectedNode(null);
    setMapKind(kind);
    setGraph(preset.make());
    setSource(0);
    setTarget(preset.count - 1);
  }

  // ---- interactive editing ----
  function onNodeClick(id) {
    if (playing) return;
    if (selectedNode == null) {
      setSelectedNode(id);
      return;
    }
    if (selectedNode === id) { setSelectedNode(null); return; }
    const existing = graph.edges.find(
      (e) => (e.from === selectedNode && e.to === id) || (e.to === selectedNode && e.from === id)
    );
    if (existing) {
      setGraph((g) => ({
        ...g,
        edges: g.edges.map((e) => e === existing ? { ...e, weight: (e.weight % 9) + 1 } : e),
      }));
    } else {
      setGraph((g) => ({ ...g, edges: [...g.edges, { from: selectedNode, to: id, weight: 4 }] }));
    }
    clearFrames();
    setSelectedNode(null);
  }

  function addNode(evt) {
    if (playing) return;
    const svg = svgRef.current;
    const rect = svg.getBoundingClientRect();
    const x = ((evt.clientX - rect.left) / rect.width) * 100;
    const y = ((evt.clientY - rect.top) / rect.height) * 100;
    const id = Math.max(...graph.nodes, -1) + 1;
    setGraph((g) => ({ ...g, nodes: [...g.nodes, id], pos: { ...g.pos, [id]: { x, y } } }));
    clearFrames();
  }

  // keyboard-friendly editing: the same changes a mouse can make
  function saveRoad() {
    const { a, b, w } = road;
    if (playing || a === b || !graph.pos[a] || !graph.pos[b] || !(w > 0)) return;
    const same = (e) => (e.from === a && e.to === b) || (e.from === b && e.to === a);
    setGraph((g) => ({ ...g, edges: [...g.edges.filter((e) => !same(e)), { from: a, to: b, weight: w }] }));
    clearFrames();
  }

  function addCity() {
    if (playing) return;
    const id = Math.max(...graph.nodes) + 1;
    const pos = { x: 8 + ((id * 29) % 84), y: 10 + ((id * 47) % 80) };
    setGraph((g) => ({ ...g, nodes: [...g.nodes, id], pos: { ...g.pos, [id]: pos } }));
    clearFrames();
  }

  function removeLastNode() {
    if (playing || graph.nodes.length <= 2) return;
    const id = Math.max(...graph.nodes);
    setGraph((g) => ({
      nodes: g.nodes.filter((n) => n !== id),
      edges: g.edges.filter((e) => e.from !== id && e.to !== id),
      pos: Object.fromEntries(Object.entries(g.pos).filter(([k]) => Number(k) !== id)),
    }));
    clearFrames();
    if (source === id) setSource(graph.nodes[0]);
    if (target === id) setTarget(graph.nodes.find((n) => n !== source) ?? 0);
  }

  const f = frame;
  const visitedSet = new Set(f?.visited || []);
  const frontierSet = new Set(f?.frontier || []);
  const pathSet = new Set(f?.path || []);
  const curEdge = f?.currentEdge;

  // the via map (reconstruct predecessors from the frame history)
  // Via column: the LIVE predecessor map from the current frame — fills as
  // relaxations improve distances, not only once the path is final
  const viaMap = f?.prev || {};

  function nodeCls(id) {
    if (pathSet.has(id)) return 'gnode path';
    if (id === source) return 'gnode source';
    if (id === target) return 'gnode target';
    if (visitedSet.has(id)) return 'gnode visited';
    if (frontierSet.has(id)) return 'gnode frontier';
    return 'gnode';
  }

  function edgeCls(e) {
    if (curEdge && ((curEdge.from === e.from && curEdge.to === e.to) || (curEdge.from === e.to && curEdge.to === e.from))) {
      return f?.relaxing ? 'gedge relaxing' : 'gedge checking';
    }
    if (pathSet.size > 1) {
      const onPath = f.path.some((n, i) => {
        const next = f.path[i + 1];
        return next != null && ((e.from === n && e.to === next) || (e.to === n && e.from === next));
      });
      if (onPath) return 'gedge path';
    }
    if (visitedSet.has(e.from) && visitedSet.has(e.to)) return 'gedge settled';
    return 'gedge';
  }

  const totalFrames = framesRef.current.length;
  const dense = mapKind === 'large';

  // build the visit log: every frame whose note mentions settling/expanding,
  // up to the current step
  const logEntries = useMemo(() => {
    if (!framesRef.current.length) return [];
    const out = [];
    for (let i = 0; i <= Math.min(stepIdx, framesRef.current.length - 1); i++) {
      const fr = framesRef.current[i];
      if (fr.settledLog) {
        for (const entry of fr.settledLog) out.push({ step: i + 1, ...entry });
      }
    }
    return out;
  }, [stepIdx, f]);

  return (
    <div className="graph-lab">
      <div className="algo-tabs" role="tablist" aria-label="Pathfinding algorithm">
        {Object.entries(ALGOS).map(([id, a]) => (
          <button key={id} role="tab" aria-selected={algo === id}
            className={`algo-tab${algo === id ? ' active' : ''}`}
            onClick={() => { clearFrames(); setAlgo(id); }}>{a.name}</button>
        ))}
      </div>
      <p className="algo-blurb">
        {ALGOS[algo].blurb}
        {' '}Click two cities to build a road (click it again to cycle its cost); click empty space to add a city.
      </p>

      <div className="lab-controls card">
        <div className="map-picker" role="radiogroup" aria-label="Choose a map">
          {MAP_PRESETS.map((m) => (
            <button
              key={m.id}
              role="radio"
              aria-checked={mapKind === m.id}
              title={m.description}
              className={`map-option${mapKind === m.id ? ' on' : ''}`}
              onClick={() => switchMap(m.id)}
              disabled={playing}
            >
              {m.label}
              <span className="map-option-count">{m.count}</span>
            </button>
          ))}
        </div>
        <label className="lab-control">
          <span className="lab-label">From</span>
          <select value={source} onChange={(e) => { setSource(Number(e.target.value)); clearFrames(); }} disabled={playing}>
            {graph.nodes.map((n) => <option key={n} value={n}>{name(n)}</option>)}
          </select>
        </label>
        <label className="lab-control">
          <span className="lab-label">To</span>
          <select value={target} onChange={(e) => { setTarget(Number(e.target.value)); clearFrames(); }} disabled={playing}>
            {graph.nodes.map((n) => <option key={n} value={n}>{name(n)}</option>)}
          </select>
        </label>
        <label className="lab-control">
          <span className="lab-label">Speed: {speed === 1 ? 'slow-mo' : speed}</span>
          <input type="range" min={1} max={30} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} aria-label="Playback speed" />
        </label>
        <div className="lab-buttons">
          {playing
            ? <button className="btn btn-primary" onClick={stop}>Pause</button>
            : <button className="btn btn-primary" onClick={handlePlay}>Play</button>}
          <button className="btn btn-ghost" onClick={handleBack} disabled={stepIdx === 0}>← Back</button>
          <button className="btn btn-ghost" onClick={handleStep}>Step →</button>
          <button className="btn btn-ghost" onClick={resetAll}>Reset</button>
          <button className="btn btn-ghost" onClick={removeLastNode}>− City</button>
        </div>
      </div>

      <div className="algo-tabs">
        {['a', 'b'].map((k) => (
          <select key={k} className="algo-tab" aria-label={`Road end ${k}`} value={road[k]}
            onChange={(e) => setRoad({ ...road, [k]: Number(e.target.value) })}>
            {graph.nodes.map((n) => <option key={n} value={n}>{name(n)}</option>)}
          </select>
        ))}
        <input className="algo-tab" type="number" min={1} aria-label="Road cost" value={road.w}
          onChange={(e) => setRoad({ ...road, w: Number(e.target.value) })} />
        <button className="algo-tab" onClick={saveRoad}>Save road</button>
        <button className="algo-tab" onClick={addCity}>Add city</button>
        <button className={`algo-tab${compare ? ' active' : ''}`} aria-pressed={compare}
          onClick={() => { stop(); setCompare(!compare); }}>Compare Dijkstra and A*</button>
      </div>
      {compare && <Compare graph={graph} source={source} target={target} mapKind={mapKind} name={name} />}

      <div className={`graph-viz card${dense ? ' dense' : ''}`} aria-hidden="true">
        <GraphDiagram
          key={`${algo}-${mapKind}`}
          graph={graph} frame={f} mapKind={mapKind} name={name}
          nodeCls={nodeCls} edgeCls={edgeCls} selected={selectedNode}
          onNode={onNodeClick} onCanvas={addNode} svgRef={svgRef}
        />
        <div className="graph-legend">
          <span className="gl"><i className="sw source" />origin</span>
          <span className="gl"><i className="sw target" />destination</span>
          <span className="gl"><i className="sw frontier" />discovered (tentative)</span>
          <span className="gl"><i className="sw visited" />settled (final)</span>
          <span className="gl"><i className="sw path" />shortest route</span>
        </div>
      </div>

      <Transport total={framesRef.current.length} current={stepIdx} playing={playing}
        onSeek={setStepIdx} onPlay={handlePlay} onPause={stop} onStep={handleStep} onBack={handleBack} />

      <JavaTracePanel code={ALGOS[algo].code} caption={`${algo}.java`}
        frame={f && { javaLine: traceLine(algo, ALGOS[algo].code, f.note) }} />

      <div className="viz-status">
        <p className="viz-note" role="status" aria-live="polite">
          {f ? f.note : 'Press Play — or Step through each settlement and relaxation.'}
        </p>
        {totalFrames > 0 && (
          <p className="viz-stats">step {Math.min(stepIdx + 1, totalFrames)} of {totalFrames}</p>
        )}
      </div>

      {/* the distance table: every city's current state at a glance */}
      {showTable && f && (
        <div className="card graph-table-wrap">
          <div className="graph-table-head">
            <h4 className="graph-table-title">Distance table</h4>
            <button className="btn btn-ghost graph-table-toggle" onClick={() => setShowTable(false)}>Hide</button>
          </div>
          <table className="graph-table">
            <thead>
              <tr>
                <th>City</th>
                <th>Distance</th>
                <th>Via</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {graph.nodes.map((id) => {
                const d = f.dist?.[id];
                const settled = visitedSet.has(id);
                const discovered = frontierSet.has(id);
                const status = settled
                  ? (pathSet.has(id) ? 'on the route' : 'settled')
                  : discovered ? 'discovered' : 'undiscovered';
                return (
                  <tr key={id} className={pathSet.has(id) ? 'on-path' : ''}>
                    <td>{name(id)}{id === source ? ' (origin)' : ''}{id === target ? ' (destination)' : ''}</td>
                    <td className="num">{d == null ? '∞' : d}</td>
                    <td>{viaMap[id] != null ? name(viaMap[id]) : '—'}</td>
                    <td><span className={`gstatus ${settled ? 'ok' : discovered ? 'tent' : ''}`}>{status}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {!showTable && (
        <button className="btn btn-ghost" onClick={() => setShowTable(true)}>Show distance table</button>
      )}

      {/* the visit log: what the algorithm did, in order */}
      {logEntries.length > 0 && (
        <div className="card graph-log">
          <h4 className="graph-table-title">Visit log</h4>
          <ol className="graph-log-list">
            {logEntries.slice(-12).map((e, i) => (
              <li key={i} className={e.city === target ? 'log-target' : ''}>
                <span className="log-step">#{e.step}</span>
                <span className="log-city">{name(e.city)}</span>
                <span className="log-detail">{e.detail}</span>
              </li>
            ))}
          </ol>
          {logEntries.length > 12 && <p className="graph-log-more">…showing the last 12 of {logEntries.length}</p>}
        </div>
      )}

      {/* the visible step history — step 1 to step n, click to jump */}
      {framesRef.current.length > 0 && (
        <StepList
          steps={framesRef.current}
          current={stepIdx}
          onJump={(idx) => { stop(); setStepIdx(idx); }}
        />
      )}

      {algo === 'dijkstra' ? <AlgorithmGuide
        title="How Dijkstra works — the ideas and the code"
        explain={[
          'Dijkstra explores a map in order of how close each city is: it always settles the discovered city with the smallest tentative distance, marks that distance as final, then relaxes every road out of it — offering each neighbour a route through the settled city and updating it if that route is cheaper. Once the destination settles, its distance is provably optimal.',
          'The distance table above mirrors the algorithm\'s bookkeeping: distance = best cost found so far, via = the city that produced it, status = undiscovered → discovered → settled. The visit log records the settlements in the order they happen — that ordering, always smallest-distance-first, is the entire algorithm.',
        ]}
        code={DIJKSTRA_CODE}
      /> : (
        <AlgorithmGuide title={`How ${ALGOS[algo].name} works`} explain={ALGOS[algo].explain}
          code={ALGOS[algo].code} caption={`${algo}.java`} />
      )}
    </div>
  );
}
