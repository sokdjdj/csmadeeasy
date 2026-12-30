import React from 'react';
import CodeBlock from './CodeBlock.jsx';
import './JavaTracePanel.css';

/**
 * A step-synced Java code panel: highlights the current line of the Java
 * implementation and shows the live variable values beside it.
 * frame.javaLine — 1-based active line
 * frame.vars     — { name: value } shown in the watch strip
 */
export default function JavaTracePanel({ code, caption, frame, visible = true }) {
  if (!visible || !code) return null;
  const line = frame?.javaLine;
  const vars = frame?.vars;

  return (
    <div className="jtp">
      <div className="jtp-head">
        <h4 className="jtp-title">Java trace</h4>
        <p className="jtp-hint">the highlighted line is executing</p>
      </div>
      <CodeBlock
        code={code}
        caption={caption || 'algorithm.java'}
        highlight={line ? [line] : []}
        compact
      />
      {vars && Object.keys(vars).length > 0 && (
        <div className="jtp-vars" aria-label="Variable values">
          {Object.entries(vars).map(([name, value]) => (
            <span key={name} className="jtp-var">
              <span className="jtp-var-name">{name}</span>
              <span className="jtp-var-value">{formatVar(value)}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function formatVar(v) {
  if (v === null) return 'null';
  if (Array.isArray(v)) return `[${v.join(', ')}]`;
  return String(v);
}
