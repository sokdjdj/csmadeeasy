import React, { useMemo, useState } from 'react';
import CodeBlock from './CodeBlock.jsx';
import './Quiz.css';
import { recordQuiz, recordMcq } from '../lib/progress.js';

/**
 * Shared quiz engine used by both pop quizzes and the MCQ bank.
 * Set `trackId` to record each answered question (correct/missed) for the
 * Review Missed mode; pop quizzes omit it and only record the final score.
 * question = { ...same schema... , id?: string }
 */
export default function Quiz({ questions, quizId, title = 'Pop Quiz', trackId, onCleared, onComplete }) {
  const [answers, setAnswers] = useState({});     // qIndex -> chosen option index
  const [revealed, setRevealed] = useState({});   // qIndex -> true (answered)
  const [finished, setFinished] = useState(false);

  const score = useMemo(
    () => questions.reduce((s, q, i) => (answers[i] === q.answer ? s + 1 : s), 0),
    [answers, questions]
  );
  const answeredCount = Object.keys(revealed).length;

  function choose(qi, oi) {
    if (revealed[qi]) return; // locked after answer (instant-feedback mode)
    setAnswers((a) => ({ ...a, [qi]: oi }));
    setRevealed((r) => ({ ...r, [qi]: true }));
    if (trackId && questions[qi].id != null) {
      recordMcq(trackId, questions[qi].id, oi === questions[qi].answer);
    }
  }

  function finish() {
    setFinished(true);
    recordQuiz(quizId, score, questions.length);
    if (onComplete) onComplete(score, questions.length);
  }

  function restart() {
    setAnswers({});
    setRevealed({});
    setFinished(false);
  }

  if (questions.length === 0) {
    return <div className="card quiz-empty">No questions here yet — more coming soon.</div>;
  }

  return (
    <div className="quiz">
      <div className="quiz-head">
        <div>
          <p className="eyebrow">{title}</p>
          <p className="quiz-progress">{answeredCount} of {questions.length} answered</p>
        </div>
        {!finished && answeredCount === questions.length && (
          <button className="btn btn-primary" onClick={finish}>See Results</button>
        )}
        {finished && (
          <button className="btn btn-ghost" onClick={restart}>Try Again</button>
        )}
      </div>

      {finished && (
        <div className="quiz-result" role="status">
          <span className="quiz-score">
            {score} / {questions.length}
          </span>
          <span className="quiz-score-label">
            {score === questions.length ? 'Perfect — you own this topic.'
              : score >= questions.length * 0.7 ? 'Solid. Review the ones you missed.'
              : 'Worth another pass through the notes above.'}
          </span>
          {onCleared && score === questions.length && (
            <button className="btn btn-ghost" onClick={onCleared}>
              Clear missed list
            </button>
          )}
        </div>
      )}

      <ol className="quiz-list">
        {questions.map((q, qi) => {
          const chosen = answers[qi];
          const isRevealed = revealed[qi];
          const correct = chosen === q.answer;
          return (
            <li key={qi} className="quiz-item">
              <p className="quiz-prompt">
                <span className="quiz-type-tag" data-type={q.type}>{tagFor(q.type)}</span>
                {formatInline(q.prompt)}
              </p>
              {q.code && <CodeBlock code={q.code} caption={q.codeCaption} highlight={q.codeHighlight} compact />}
              <div className="quiz-options" role="listbox" aria-label={`Question ${qi + 1} options`}>
                {q.options.map((opt, oi) => {
                  const isChosen = chosen === oi;
                  const isAnswer = q.answer === oi;
                  let cls = 'option';
                  if (isRevealed) {
                    if (isAnswer) cls += ' correct';
                    else if (isChosen) cls += ' wrong';
                    else cls += ' dimmed';
                  }
                  return (
                    <button
                      key={oi}
                      className={cls}
                      disabled={isRevealed}
                      onClick={() => choose(qi, oi)}
                      aria-pressed={isChosen}
                    >
                      <span className="option-letter">{String.fromCharCode(65 + oi)}</span>
                      <span className="option-text">{opt}</span>
                      {isRevealed && isAnswer && <span className="option-mark ok">✓</span>}
                      {isRevealed && isChosen && !isAnswer && <span className="option-mark bad">✗</span>}
                    </button>
                  );
                })}
              </div>
              {isRevealed && (
                <div className={`quiz-explain ${correct ? 'ok' : 'wrong'}`} role="status">
                  <strong>{correct ? 'Correct.' : 'Not quite.'}</strong> {formatInline(q.explain)}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** Same minimal inline formatting as NotesBlocks: **bold** and `code`. */
function formatInline(text) {
  if (typeof text !== 'string') return text;
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((p, i) => {
    if (p.startsWith('**') && p.endsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith('`') && p.endsWith('`')) return <code key={i}>{p.slice(1, -1)}</code>;
    return <React.Fragment key={i}>{p}</React.Fragment>;
  });
}

function tagFor(type) {
  switch (type) {
    case 'output': return 'Predict the output';
    case 'error': return 'Spot the error';
    case 'truefalse': return 'True or False';
    default: return 'Multiple choice';
  }
}
