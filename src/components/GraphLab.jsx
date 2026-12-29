import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { dijkstraFrames, astarFrames } from '../codelab/algorithms.js';
import { usePlayer } from '../codelab/usePlayer.js';
import AlgorithmGuide from './AlgorithmGuide.jsx';
import StepList from './StepList.jsx';
import './GraphLab.css';

// A real-life map: Malaysian cities. Node ids map to names; distances
// are stylised road costs — plausible, not geographic.
const CITY_NAMES = [
  'KL', 'Seremban', 'Melaka', 'Kuantan', 'JB', 'Ipoh', 'Penang',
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
      { from: 0, to: 1, weight: 4 },
      { from: 0, to: 2, weight: 3 },
      { from: 1, to: 3, weight: 5 },
      { from: 2, to: 3, weight: 2 },
      { from: 2, to: 4, weight: 6 },
      { from: 3, to: 4, weight: 2 },
      { from: 3, to: 5, weight: 4 },
      { from: 4, to: 6, weight: 3 },
      { from: 5, to: 6, weight: 5 },
    ],
    pos: {
      0: { x: 10, y: 50 },
      1: { x: 32, y: 22 },
      2: { x: 32, y: 76 },
      3: { x: 55, y: 48 },
      4: { x: 78, y: 76 },
      5: { x: 78, y: 22 },
      6: { x: 95, y: 48 },
    },
  };
}

// ---- map 2: moderate — 12 nodes in a road-network layout (grid + diagonals),
// numbered, nodes at the edges AND forming connectors between them ----
function mediumGraph() {
  // 4 rows x 3 cols grid, jittered, with ring + inner connectors
  const nodes = [];
  const pos = {};
  const cols = 3, rows = 4;
  let id = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const jitter = ((r * 7 + c * 13) % 5) - 2;
      nodes.push(id);
      pos[id] = { x: 16 + c * 34 + jitter, y: 10 + r * 26 + (jitter + 2) };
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
  edges.push({ from: idx(2, 0), to: idx(3, 1), weight: 3 });
  edges.push({ from: idx(1, 2), to: idx(2, 1), weight: 4 });
  return { kind: 'medium', nodes, edges, pos };
}

// ---- map 3: large — 30 nodes scattered across the canvas INCLUDING the
// middle (no circle), numbered, connected by nearby links ----
function largeGraph() {
  const nodes = [];
  const pos = {};
  // deterministic scatter: a jittered lattice with a hole pattern that
  // leaves room between nodes, 6 rows x 5 cols = 30, jitter varies per node
  const cols = 5, rows = 6;
  let id = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const jx = ((id * 17) % 9) - 4;
      const jy = ((id * 11) % 7) - 3;
      nodes.push(id);
      pos[id] = { x: 10 + c * 20 + jx, y: 12 + r * 15.5 + jy };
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
    const gen = algo === 'astar'
      ? astarFrames(graph, source, target)
      : dijkstraFrames(graph, source, target);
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
  const viaMap = useMemo(() => {
    if (!f) return {};
    const frames = framesRef.current;
    const via = {};
    // walk frames up to the current step, replaying relaxation updates:
    // each frame's dist snapshot tells us the current best cost per node;
    // a node's predecessor is the settled node whose relaxation improved it.
    // Simpler and robust: re-derive by replaying the generator is complex —
    // instead we read dist snapshots: for the final path we have prev info
    // in the path frames. For the table we show dist + status only, and
    // reconstruct via from the path frame when present.
    if (f.path && f.path.length > 1) {
      for (let i = 0; i < f.path.length - 1; i++) {
        via[f.path[i + 1]] = f.path[i];
      }
    }
    void frames;
    return via;
  }, [f]);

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
  const showLabels = mapKind !== 'large';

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
        <button
          role="tab"
          aria-selected={algo === 'dijkstra'}
          className={`algo-tab${algo === 'dijkstra' ? ' active' : ''}`}
          onClick={() => { clearFrames(); setAlgo('dijkstra'); }}
        >
          Dijkstra
        </button>
        <button
          role="tab"
          aria-selected={algo === 'astar'}
          className={`algo-tab${algo === 'astar' ? ' active' : ''}`}
          onClick={() => { clearFrames(); setAlgo('astar'); }}
        >
          A* Search
        </button>
      </div>
      <p className="algo-blurb">
        {algo === 'dijkstra'
          ? <><strong>Dijkstra's shortest path.</strong> Cities settle one at a time — always the one with the smallest known distance — and each settlement <em>relaxes</em> its roads: if travelling through this city is cheaper, the neighbour's distance improves.</>
          : <><strong>A* search.</strong> Like Dijkstra, but the OPEN set is ordered by f = g + h — cost so far plus a heuristic estimate of the remaining distance — so cities that seem to lead toward the target expand first.</>}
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

      <div className={`graph-viz card${dense ? ' dense' : ''}`} aria-hidden="true">
        <svg ref={svgRef} viewBox="0 0 100 62" preserveAspectRatio="none" className="graph-svg" onClick={addNode}>
          {graph.edges.map((e, i) => {
            const a = graph.pos[e.from];
            const b = graph.pos[e.to];
            if (!a || !b) return null;
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2;
            return (
              <g key={i} onClick={(ev) => { ev.stopPropagation(); onNodeClick(e.from); onNodeClick(e.to); }}>
                <line x1={a.x} y1={a.y * 0.62} x2={b.x} y2={b.y * 0.62} className={edgeCls(e)} />
                {showLabels && (
                  <text x={mx} y={my * 0.62 - 1.2} className="gedge-label" textAnchor="middle">{e.weight}</text>
                )}
              </g>
            );
          })}
          {graph.nodes.map((id) => {
            const p = graph.pos[id];
            const d = f?.dist?.[id];
            return (
              <g key={id} className={nodeCls(id) + (selectedNode === id ? ' selected' : '')}
                 onClick={(ev) => { ev.stopPropagation(); onNodeClick(id); }}>
                <circle cx={p.x} cy={p.y * 0.62} r={dense ? 2.2 : 3.4} />
                <text x={p.x} y={p.y * 0.62 + 1} className="gnode-label" textAnchor="middle">
                  {name(id)}
                </text>
                {showLabels && (
                  <text x={p.x} y={p.y * 0.62 - 4.6} className="gnode-dist" textAnchor="middle">
                    {d == null ? '∞' : d}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <div className="graph-legend">
          <span className="gl"><i className="sw source" />origin</span>
          <span className="gl"><i className="sw target" />destination</span>
          <span className="gl"><i className="sw frontier" />discovered (tentative)</span>
          <span className="gl"><i className="sw visited" />settled (final)</span>
          <span className="gl"><i className="sw path" />shortest route</span>
        </div>
      </div>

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

      <AlgorithmGuide
        title="How Dijkstra works — the ideas and the code"
        explain={[
          'Dijkstra explores a map in order of how close each city is: it always settles the discovered city with the smallest tentative distance, marks that distance as final, then relaxes every road out of it — offering each neighbour a route through the settled city and updating it if that route is cheaper. Once the destination settles, its distance is provably optimal.',
          'The distance table above mirrors the algorithm\'s bookkeeping: distance = best cost found so far, via = the city that produced it, status = undiscovered → discovered → settled. The visit log records the settlements in the order they happen — that ordering, always smallest-distance-first, is the entire algorithm.',
        ]}
        code={`public static int[] dijkstra(int[][] roads, int n, int source) {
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
}`}
      />
    </div>
  );
}
