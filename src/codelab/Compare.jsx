import React, { useMemo, useState } from 'react';
import { dijkstraFrames, astarFrames } from './algorithms.js';
import GraphDiagram from './GraphDiagram.jsx';

const key = (a, b) => [a, b].sort().join('-');

/* Dijkstra and A* on the same map, advanced by one shared slider. */
export default function Compare({ graph, source, target, mapKind, name }) {
  const runs = useMemo(() => [['Dijkstra', dijkstraFrames], ['A*', astarFrames]]
    .map(([label, gen]) => [label, [...gen(graph, source, target)]]), [graph, source, target]);
  const [at, setAt] = useState(0);
  const max = Math.max(...runs.map(([, f]) => f.length)) - 1;

  return (
    <div className="array-lab">
      <input type="range" min={0} max={max} value={Math.min(at, max)} aria-label="Step both searches"
        onChange={(e) => setAt(Number(e.target.value))} />
      {runs.map(([label, frames]) => {
        const f = frames[Math.min(at, frames.length - 1)];
        const path = f.path || [];
        const onPath = new Set(path.slice(1).map((n, i) => key(path[i], n)));
        const nodeCls = (id) => `gnode ${path.includes(id) ? 'path' : id === source ? 'source'
          : id === target ? 'target' : f.visited.includes(id) ? 'visited' : f.frontier.includes(id) ? 'frontier' : ''}`;
        return (
          <div key={label} className="graph-viz card">
            <p className="viz-note"><strong>{label}</strong>: {f.visited.length} nodes settled
              {path.length ? `, route cost ${f.dist[target]}` : ''}</p>
            <GraphDiagram graph={graph} frame={f} mapKind={mapKind} name={name} nodeCls={nodeCls}
              edgeCls={(e) => `gedge${onPath.has(key(e.from, e.to)) ? ' path' : ''}`}
              onNode={() => {}} onCanvas={() => {}} />
            {f.f && (
              <p className="viz-stats" style={{ whiteSpace: 'normal' }}>
                {Object.keys(f.dist).map((id) => {
                  const g = f.dist[id];
                  return `${name(Number(id))}: g ${g} + h ${(f.f[id] - g).toFixed(1)} = f ${f.f[id].toFixed(1)}`;
                }).join('  |  ')}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
