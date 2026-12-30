import React, { useMemo, useState } from 'react';
import CodeBlock from './CodeBlock.jsx';
import './Quiz.css';
import { recordQuiz, recordMcq, recordAttempt } from '../lib/progress.js';

/**
 * Shared quiz engine used by pop quizzes, the MCQ bank and mock exams.
 *
 * Options are shuffled ONCE per session (per Quiz mount) so students can't
 * memorise letter positions — with two exceptions:
 *  - truefalse questions keep their True/False order (natural reading order)
 *  - shuffled positions stay stable across re-renders via useMemo
 * The correct-answer tracking is remapped through the shuffle so scoring,
 * reveal highlighting and missed-question recording stay correct.
 *
 * Set `trackId` to record each answered question for Review Missed.
 * Set `suppressFeedback` for exam mode: no per-question reveal — answers are
 * collected silently and everything is shown after finishing.
 */
export default function Quiz({ questions, quizId, title = 'Pop Quiz', trackId, onCleared, onComplete, suppressFeedback = false }) {
  const [answers, setAnswers] = useState({});     // qIndex -> chosen option index
  const [revealed, setRevealed] = useState({});   // qIndex -> true (answered)
  const [finished, setFinished] = useState(false);

  // One stable shuffle per session: an array mapping display position ->
  // original option index. true/false questions pass through unshuffled.
  const shuffleMap = useMemo(
    () => questions.map((q) => {
      if (q.type === 'truefalse') return q.options.map((_, i) => i);
      const idx = q.options.map((_, i) => i);
      for (let i = idx.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [idx[i], idx[j]] = [idx[j], idx[i]];
      }
      return idx;
    }),
    // re-shuffle only when the question set itself changes identity
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [questions]
  );

  // display options = q.options[shuffleMap[qi][pos]]
  // the displayed letter of the correct answer = shuffleMap[qi].indexOf(q.answer)
  const correctDisplay = useMemo(
    () => questions.map((q, qi) => shuffleMap[qi].indexOf(q.answer)),
    [questions, shuffleMap]
  );

  const score = useMemo(
    () => questions.reduce((s, q, i) => (answers[i] === q.answer ? s + 1 : s), 0),
    [answers, questions]
  );
  const answeredCount = Object.keys(revealed).length;

  function choose(qi, oi) {
    if (revealed[qi]) return; // locked after answer
    setAnswers((a) => ({ ...a, [qi]: oi }));
    setRevealed((r) => ({ ...r, [qi]: true }));
    if (trackId && questions[qi].id != null) {
      const correct = oi === questions[qi].answer;
      recordMcq(trackId, questions[qi].id, correct);
      recordAttempt(trackId, questions[qi].id, correct);
    }
  }

  function finish() {
    setFinished(true);
    if (quizId) recordQuiz(quizId, score, questions.length);
    if (onComplete) {
      // results: one entry per question — { question, chosen, correct }
      // lets exam mode build per-chapter scorecards
      const results = questions.map((q, i) => ({
        question: q,
        chosen: answers[i],
        correct: answers[i] === q.answer,
      }));
      onComplete(score, questions.length, results);
    }
  }

  function restart() {
    setAnswers({});
    setRevealed({});
    setFinished(false);
  }

  if (questions.length === 0) {
    return <div className="card quiz-empty">No questions here yet — more coming soon.</div>;
  }

  const showReveal = !suppressFeedback; // per-question reveal only in practice mode

  return (
    <div className={`quiz${suppressFeedback ? ' exam-mode' : ''}`}>
      <div className="quiz-head">
        <div>
          <p className="eyebrow">{title}</p>
          <p className="quiz-progress">{answeredCount} of {questions.length} answered</p>
        </div>
        {!finished && answeredCount === questions.length && (
          <button className="btn btn-primary" onClick={finish}>
            {suppressFeedback ? 'Submit Exam' : 'See Results'}
          </button>
        )}
        {finished && !suppressFeedback && (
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
          const isRevealed = showReveal ? revealed[qi] : finished;
          const correct = chosen === q.answer;
          const order = shuffleMap[qi];
          return (
            <li key={qi} className="quiz-item">
              <p className="quiz-prompt">
                <span className="quiz-type-tag" data-type={q.type}>{tagFor(q.type)}</span>
                {formatInline(q.prompt)}
              </p>
              {q.code && <CodeBlock code={q.code} caption={q.codeCaption} highlight={q.codeHighlight} compact />}
              <div className="quiz-options" role="listbox" aria-label={`Question ${qi + 1} options`}>
                {order.map((origIdx, pos) => {
                  const isChosen = chosen === origIdx;
                  const isAnswer = q.answer === origIdx;
                  let cls = 'option';
                  if (isRevealed) {
                    if (isAnswer) cls += ' correct';
                    else if (isChosen) cls += ' wrong';
                    else cls += ' dimmed';
                  } else if (isChosen) {
                    cls += ' chosen'; // exam mode: quiet selection state
                  }
                  return (
                    <button
                      key={pos}
                      className={cls}
                      disabled={isRevealed}
                      onClick={() => choose(qi, origIdx)}
                      aria-pressed={isChosen}
                    >
                      <span className="option-letter">{String.fromCharCode(65 + pos)}</span>
                      <span className="option-text">{q.options[origIdx]}</span>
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
