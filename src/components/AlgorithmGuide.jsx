import React, { useState } from 'react';
import CodeBlock from './CodeBlock.jsx';
import './AlgorithmGuide.css';

/**
 * Explanation + Java skeleton shown under every Code Lab module.
 * props: title, explain (string | string[] of paragraphs), code (Java skeleton)
 */
export default function AlgorithmGuide({ title = 'How it works', explain, code, caption }) {
  const [open, setOpen] = useState(false);

  const paragraphs = Array.isArray(explain) ? explain : [explain];

  return (
    <div className="algo-guide">
      <button
        className="algo-guide-head"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="algo-guide-title">{title}</span>
        <span className="topic-chevron">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="algo-guide-body card">
          {paragraphs.map((p, i) => (
            <p key={i} className="algo-guide-p">{p}</p>
          ))}
          {code && <CodeBlock code={code} caption={caption || 'Java skeleton'} compact />}
        </div>
      )}
    </div>
  );
}
