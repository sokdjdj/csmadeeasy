import React, { useEffect, useRef, useState } from 'react';
import { mcqBankWithIds as mcqBank } from '../data/mcq-ids.js';
import Quiz from '../components/Quiz.jsx';
import { recordQuiz } from '../lib/progress.js';
import './ExamPage.css';

function shuffle(a) {
  const out = [...a];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const fmt = (secs) => `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;

export default function ExamPage() {
  const [phase, setPhase] = useState('setup');   // setup | running | done
  const [picked, setPicked] = useState(() => mcqBank.map((b) => b.id));
  const [count, setCount] = useState(20);
  const [minutes, setMinutes] = useState(20);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [exam, setExam] = useState(null);        // { questions, startedAt }
  const [results, setResults] = useState(null);  // per-question results from Quiz
  const timerRef = useRef(null);

  const chosenBanks = mcqBank.filter((b) => picked.includes(b.id));
  const maxQuestions = chosenBanks.reduce((n, b) => n + b.questions.length, 0);

  function toggleBank(id) {
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  }

  function startExam() {
    if (chosenBanks.length === 0) return;
    const n = Math.min(count, maxQuestions);
    // draw proportionally: shuffle each bank, round-robin interleave, cut to n
    const pools = chosenBanks.map((b) => shuffle(b.questions));
    const mixed = [];
    let more = true;
    while (more) {
      more = false;
      for (const pool of pools) {
        if (pool.length) { mixed.push(pool.shift()); more = true; }
      }
    }
    setExam({ questions: mixed.slice(0, n) });
    setResults(null);
    setSecondsLeft(minutes * 60);
    setPhase('running');
  }

  // countdown; on zero the exam auto-submits (results come from the Quiz)
  useEffect(() => {
    if (phase !== 'running') return undefined;
    timerRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [phase]);

  // when time hits zero mid-run, flip to done; the Quiz keeps its state
  // (same key) so the answers given so far are revealed by the finished view
  useEffect(() => {
    if (phase === 'running' && secondsLeft === 0) setPhase('done');
  }, [phase, secondsLeft]);

  function finishExam(score, total, perQuestion) {
    if (timerRef.current) clearInterval(timerRef.current);
    recordQuiz('mock-exam', score, total);
    setResults(perQuestion);
    setPhase('done');
    // the Quiz's own finish() has already revealed its explanations
  }

  if (phase === 'setup') {
    return (
      <div className="exam-page">
        <header className="page-head">
          <p className="eyebrow">Mock Exam</p>
          <h2 className="section-title">Exam conditions</h2>
          <p className="page-sub">
            Choose your chapters, question count and time limit. Feedback comes only at the end —
            just like the real thing. Questions are drawn proportionally from the chapters you pick.
          </p>
        </header>

        <div className="card exam-setup">
          <div className="exam-section">
            <p className="eyebrow">Chapters</p>
            <div className="exam-chapter-grid">
              {mcqBank.map((b) => (
                <label key={b.id} className={`exam-chapter${picked.includes(b.id) ? ' on' : ''}`}>
                  <input
                    type="checkbox"
                    checked={picked.includes(b.id)}
                    onChange={() => toggleBank(b.id)}
                  />
                  <span>{b.title}</span>
                  <span className="exam-chapter-count">{b.questions.length}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="exam-section exam-sliders">
            <label className="lab-control">
              <span className="lab-label">
                Questions: {Math.min(count, maxQuestions)}{count > maxQuestions ? ` (max ${maxQuestions})` : ''}
              </span>
              <input
                type="range" min={5} max={60} step={5} value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                aria-label="Number of questions"
              />
            </label>
            <label className="lab-control">
              <span className="lab-label">Time limit: {minutes} min</span>
              <input
                type="range" min={5} max={90} step={5} value={minutes}
                onChange={(e) => setMinutes(Number(e.target.value))}
                aria-label="Time limit in minutes"
              />
            </label>
          </div>

          <div className="exam-actions">
            <button className="btn btn-primary" onClick={startExam} disabled={chosenBanks.length === 0}>
              Start exam
            </button>
            {chosenBanks.length === 0 && <span className="exam-hint">Pick at least one chapter</span>}
          </div>
        </div>
      </div>
    );
  }

  // per-chapter tally from the Quiz's results
  const scoresByBank = results
    ? Object.entries(
        results.reduce((acc, r) => {
          const key = r.question.id?.split('-q')[0] || r.question.bankId || 'unknown';
          acc[key] = acc[key] || { right: 0, total: 0 };
          acc[key].total += 1;
          if (r.correct) acc[key].right += 1;
          return acc;
        }, {})
      ).map(([bankId, { right, total }]) => {
        const bank = mcqBank.find((b) => b.id === bankId);
        return { bankId, title: bank ? bank.title : bankId, right, total };
      }).filter((s) => s.total > 0)
    : [];

  return (
    <div className="exam-page">
      {phase === 'running' && (
        <div className="exam-timer card" role="timer" aria-label="Time remaining">
          <span className={`exam-time${secondsLeft < 60 ? ' urgent' : ''}`}>{fmt(secondsLeft)}</span>
          <span className="exam-time-label">remaining</span>
        </div>
      )}
      {exam && (
        <Quiz
          key="exam-session"
          questions={exam.questions}
          quizId={null}
          title="Mock Exam"
          suppressFeedback
          onComplete={finishExam}
        />
      )}
      {phase === 'done' && results && (
        <div className="exam-scorecard card">
          <h3 className="exam-scorecard-title">Score by chapter</h3>
          {scoresByBank.map((cs) => (
            <div key={cs.bankId} className="exam-chapter-score">
              <span className="exam-chapter-name">{cs.title}</span>
              <div className="exam-bar">
                <div className="exam-bar-fill" style={{ width: `${(cs.right / cs.total) * 100}%` }} />
              </div>
              <span className="exam-chapter-frac">{cs.right}/{cs.total}</span>
            </div>
          ))}
          <button className="btn btn-primary exam-again" onClick={() => setPhase('setup')}>
            New exam
          </button>
        </div>
      )}
    </div>
  );
}
