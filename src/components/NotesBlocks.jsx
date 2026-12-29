import React, { useState } from 'react';
import CodeBlock from './CodeBlock.jsx';
import Quiz from './Quiz.jsx';
import './NotesBlocks.css';

/**
 * Renders structured note content: an array of blocks.
 * Block types:
 *  { t: 'p', text }                        paragraph (supports **bold** and `code`)
 *  { t: 'h', text }                        sub-heading inside a topic
 *  { t: 'callout', kind, title, text }     key-point / warning / tip
 *  { t: 'code', code, caption, highlight }
 *  { t: 'list', items: [string] }
 *  { t: 'table', head: [..], rows: [[..]] }
 *  { t: 'diagram', id }                    inline SVG diagrams
 *  { t: 'quiz', questions, quizId, title } pop quiz after a topic
 */
export default function NotesBlocks({ blocks }) {
  return <div className="notes-blocks">{blocks.map((b, i) => renderBlock(b, i))}</div>;
}

function renderBlock(b, i) {
  switch (b.t) {
    case 'p':
      return <p key={i} className="note-p">{inline(b.text)}</p>;
    case 'h':
      return <h4 key={i} className="note-h">{b.text}</h4>;
    case 'callout':
      return (
        <div key={i} className={`callout ${b.kind}`}>
          {b.title && <strong>{b.title}</strong>}
          <div>{inline(b.text)}</div>
        </div>
      );
    case 'code':
      return <CodeBlock key={i} code={b.code} caption={b.caption} highlight={b.highlight} />;
    case 'list':
      return (
        <ul key={i} className="note-list">
          {b.items.map((it, j) => <li key={j}>{inline(it)}</li>)}
        </ul>
      );
    case 'table':
      return (
        <div key={i} className="table-wrap">
          <table className="note-table">
            <thead><tr>{b.head.map((h, j) => <th key={j}>{h}</th>)}</tr></thead>
            <tbody>
              {b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}>{inline(c)}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
      );
    case 'quiz':
      return <OptionalQuiz key={i} questions={b.questions} quizId={b.quizId} title={b.title || 'Pop Quiz'} />;
    default:
      return null;
  }
}

/**
 * The pop quiz, collapsed behind one row — the notes read clean until the
 * student chooses to test themselves (same disclosure pattern as the video
 * suggestions).
 */
function OptionalQuiz({ questions, quizId, title }) {
  const [open, setOpen] = useState(false);
  if (questions.length === 0) return null;

  return (
    <div className="opt-quiz">
      <button
        className="opt-quiz-head"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="opt-quiz-title">
          <span className="opt-quiz-icon" aria-hidden="true">✓</span>
          {open ? title : `${title} — ${questions.length} questions`}
        </span>
        <span className="topic-chevron">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <Quiz questions={questions} quizId={quizId} title={title} />
      )}
    </div>
  );
}

/** Minimal inline formatting: **bold** and `code`. */
function inline(text) {
  if (typeof text !== 'string') return text;
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((p, i) => {
    if (p.startsWith('**') && p.endsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith('`') && p.endsWith('`')) return <code key={i}>{p.slice(1, -1)}</code>;
    return <React.Fragment key={i}>{p}</React.Fragment>;
  });
}
