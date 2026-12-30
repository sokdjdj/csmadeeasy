import React, { useState } from 'react';
import { tutorialsData } from '../data/tutorials.js';
import CodeBlock from '../components/CodeBlock.jsx';
import { getHintLevel, recordHint } from '../lib/progress.js';
import './TutorialsPage.css';

const LEVEL_NAMES = ['Nudge', 'Approach', 'Architecture', 'Skeleton'];

/** Chapter number for a sheet id — sample answers must say the right one. */
function chapterForSheet(sheetId) {
  const m = sheetId.match(/(\d+)/);
  return m ? Number(m[1]) : 2;
}

export default function TutorialsPage() {
  const [openSheet, setOpenSheet] = useState(tutorialsData[0].id);
  const [openQuestion, setOpenQuestion] = useState(null);

  return (
    <div className="tutorials-page">
      <header className="page-head">
        <p className="eyebrow">Tutorial Guide</p>
        <h2 className="section-title">Stuck? Climb the hint ladder.</h2>
        <p className="page-sub">
          Each question gives you four levels of help — from a gentle nudge to a code skeleton — before the
          full sample answer. Try to solve it with the fewest hints possible; that's the real training.
        </p>
      </header>

      {tutorialsData.map((sheet) => {
        const open = openSheet === sheet.id;
        return (
          <section key={sheet.id} className="sheet">
            <button
              className="sheet-head"
              aria-expanded={open}
              onClick={() => setOpenSheet(open ? null : sheet.id)}
            >
              <span className="sheet-title">{sheet.title}</span>
              <span className="topic-chevron">{open ? '−' : '+'}</span>
            </button>
            {open && (
              <div className="sheet-body">
                <p className="sheet-subtitle">{sheet.subtitle}</p>
                {sheet.questions.map((q) => (
                  <TutorialQuestion
                    key={q.id}
                    q={q}
                    chapter={chapterForSheet(sheet.id)}
                    open={openQuestion === q.id}
                    onToggle={() => setOpenQuestion(openQuestion === q.id ? null : q.id)}
                  />
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

function TutorialQuestion({ q, chapter, open, onToggle }) {
  const [revealed, setRevealed] = useState(() => getHintLevel(q.id) || 0);
  const [answerShown, setAnswerShown] = useState(false);

  function revealNext() {
    const next = Math.min(revealed + 1, q.hints.length);
    setRevealed(next);
    recordHint(q.id, next);
  }

  return (
    <div className={`tq${open ? ' open' : ''}`}>
      <button className="tq-head" aria-expanded={open} onClick={onToggle}>
        <span className="tq-title">{q.title}</span>
        <span className="topic-chevron">{open ? '−' : '+'}</span>
      </button>

      {open && (
        <div className="tq-body">
          <div className="tq-statement">
            {q.statement.split('\n').map((line, i) => <p key={i}>{line}</p>)}
          </div>

          <div className="tq-hints">
            <p className="eyebrow hint-eyebrow">Hint ladder — reveal one at a time</p>
            {q.hints.slice(0, revealed).map((h) => (
              <div key={h.level} className={`hint hint-l${h.level}`}>
                <span className="hint-tag">{LEVEL_NAMES[h.level - 1]}</span>
                <div className="hint-text">
                  {h.text.split('\n').map((line, i) => (
                    <p key={i}>{line.length ? line : '\u00A0'}</p>
                  ))}
                </div>
              </div>
            ))}

            <div className="tq-hint-actions">
              {revealed < q.hints.length && (
                <button className="btn btn-ghost" onClick={revealNext}>
                  Reveal hint {revealed + 1}: {LEVEL_NAMES[revealed]}
                </button>
              )}
              <button className="btn btn-primary" onClick={() => setAnswerShown(true)}>
                Show sample answer
              </button>
            </div>
          </div>

          {answerShown && (
            <div className="tq-answer">
              <p className="eyebrow hint-eyebrow">Sample answer — uses only Chapter {chapter} techniques</p>
              <CodeBlock code={q.answer.code} caption={`${q.id}.java`} />
              <div className="tq-explain">
                <strong>Why it works:</strong> {q.answer.explanation}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
