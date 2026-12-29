import React from 'react';
import './StepList.css';

/**
 * A visible, scrollable list of the algorithm's steps (1..n) with the
 * current step highlighted and past steps dimmed. Clicking a step jumps
 * playback there. Every step's note doubles as its list label.
 * steps: [{ note, settledLog? }]
 */
export default function StepList({ steps, current, onJump }) {
  if (!steps.length) return null;
  const visible = steps.length > 40 ? steps.slice(Math.max(0, current - 3), current + 12) : steps;
  const offset = steps.length > 40 ? Math.max(0, current - 3) : 0;

  return (
    <div className="step-list card" aria-label="Step history">
      <div className="step-list-head">
        <h4 className="graph-table-title">Steps</h4>
        <span className="step-list-count">{current + 1} / {steps.length}</span>
      </div>
      <ol className="step-list-items">
        {visible.map((s, i) => {
          const idx = offset + i;
          const cls = idx === current ? 'cur' : idx < current ? 'past' : 'future';
          return (
            <li
              key={idx}
              className={`step-row ${cls}`}
              onClick={() => onJump(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onJump(idx); }}
            >
              <span className="step-num">{idx + 1}</span>
              <span className="step-text">{s.note}</span>
            </li>
          );
        })}
      </ol>
      {steps.length > 40 && (
        <p className="graph-log-more">
          showing steps {offset + 1}–{Math.min(offset + visible.length, steps.length)} of {steps.length}
        </p>
      )}
    </div>
  );
}
