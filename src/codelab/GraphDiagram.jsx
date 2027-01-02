import React from 'react';
import './graph.css';

const Y = 0.62; // pos.y is 0..100, the viewBox is 100 x 62

export default function GraphDiagram({ graph, frame, mapKind, name, nodeCls, edgeCls, selected, onNode, onCanvas, svgRef }) {
  const dense = mapKind === 'large';
  const cities = mapKind === 'cities';
  const r = dense ? 2.3 : 3.2;
  const at = (id) => ({ x: graph.pos[id].x, y: graph.pos[id].y * Y });

  // strokes that "draw" themselves, in the direction of travel
  const path = frame?.path || [];
  const cur = frame?.currentEdge;
  const trails = path.length > 1
    ? path.slice(1).map((to, i) => ({ from: path[i], to, cls: 'route', delay: i * 280 }))
    : cur ? [{ ...cur, cls: frame.relaxing ? 'better' : 'look', delay: 0 }] : [];

  return (
    <svg ref={svgRef} viewBox="0 0 100 62" className={`gd${dense ? ' dense' : ''}`} onClick={onCanvas}>
      <defs>
        <pattern id="gd-grid" width="6.25" height="6.2" patternUnits="userSpaceOnUse">
          <path d="M6.25 0H0V6.2" fill="none" stroke="#58c4dd" strokeOpacity=".08" strokeWidth=".2" />
        </pattern>
      </defs>
      <rect width="100" height="62" fill="url(#gd-grid)" />

      {graph.edges.map((e) => {
        if (!graph.pos[e.from] || !graph.pos[e.to]) return null;
        const a = at(e.from);
        const b = at(e.to);
        return (
          <line key={`${e.from}-${e.to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={edgeCls(e)}
                onClick={(ev) => { ev.stopPropagation(); onNode(e.from); onNode(e.to); }} />
        );
      })}

      {trails.map((t) => {
        const a = at(t.from);
        const b = at(t.to);
        return (
          <line key={`${t.cls}-${t.from}-${t.to}`} className={`gd-trail ${t.cls}`} pathLength="1"
                x1={a.x} y1={a.y} x2={b.x} y2={b.y} style={{ animationDelay: `${t.delay}ms` }} />
        );
      })}

      {!dense && graph.edges.map((e) => {
        if (!graph.pos[e.from] || !graph.pos[e.to]) return null;
        const a = at(e.from);
        const b = at(e.to);
        // sit off-centre so crossing diagonals don't stack their weights
        const x = a.x + (b.x - a.x) * 0.45;
        const y = a.y + (b.y - a.y) * 0.45;
        return (
          <g key={`w${e.from}-${e.to}`} className="gd-weight">
            <circle cx={x} cy={y} r="1.9" />
            <text x={x} y={y + 0.85}>{e.weight}</text>
          </g>
        );
      })}

      {graph.nodes.map((id) => {
        const p = at(id);
        const d = frame?.dist?.[id] ?? '∞';
        return (
          <g key={id} className={nodeCls(id) + (selected === id ? ' selected' : '')}
             onClick={(ev) => { ev.stopPropagation(); onNode(id); }}>
            {cur?.from === id && <circle className="gd-halo" cx={p.x} cy={p.y} r={r} />}
            <circle cx={p.x} cy={p.y} r={r} />
            {cities ? (
              <>
                <text key={d} x={p.x} y={p.y + 1.1} className="gd-dist">{d}</text>
                <text x={p.x} y={p.y + r + 3} className="gd-name">{name(id)}</text>
              </>
            ) : (
              <>
                <text x={p.x} y={p.y + 0.9} className="gd-name">{name(id)}</text>
                {!dense && <text key={d} x={p.x} y={p.y - r - 1} className="gd-dist">{d}</text>}
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}
