import React, { useEffect, useMemo, useRef, useState } from 'react';
import { mcqBankWithIds as mcqBank } from '../data/mcq-ids.js';
import Quiz from '../components/Quiz.jsx';
import { getMcqStats, clearMcqMissed } from '../lib/progress.js';
import './McqPage.css';

/** Filter panel + quiz session. Questions are sampled into a session. */
export default function McqPage() {
  const [activeBank, setActiveBank] = useState(mcqBank[0].id);
  const [session, setSession] = useState(null); // { questions, label, review }
  const [topicFilter, setTopicFilter] = useState('All');
  const [, force] = useState(0);

  const bank = mcqBank.find((b) => b.id === activeBank);
  const topics = useMemo(() => ['All', ...new Set(bank.questions.map((q) => q.topic))], [bank]);

  // reset the topic filter when the chapter changes (topic names differ per bank)
  const bankTopics = topics.join('|');
  const lastBankTopics = useRef(bankTopics);
  useEffect(() => {
    if (lastBankTopics.current !== bankTopics) {
      lastBankTopics.current = bankTopics;
      setTopicFilter('All');
    }
  }, [bankTopics]);

  const stats = getMcqStats(bank.id);
  const missedQuestions = bank.questions.filter(
    (q) => q.id != null && stats.wrongIds.includes(q.id)
  );

  // answers record to localStorage from inside Quiz without re-rendering this
  // page — re-read the stats while a session is open so the Review button and
  // chips stay current
  const [, setStatsTick] = useState(0);
  useEffect(() => {
    if (!session) return undefined;
    const int = setInterval(() => setStatsTick((n) => n + 1), 800);
    return () => clearInterval(int);
  }, [session]);

  // cross-link from the notes page: pick the bank/topic whose topic name matches
  useEffect(() => {
    const onTopic = (e) => {
      const wanted = String(e.detail || '').toLowerCase();
      const words = wanted.split(/[\s&—-]+/).filter((w) => w.length > 3);
      // choose the bank with the most topic-name overlap
      let bestBank = null;
      let bestScore = 0;
      for (const b of mcqBank) {
        for (const t of new Set(b.questions.map((q) => q.topic))) {
          const tl = t.toLowerCase();
          const score = words.reduce((s, w) => s + (tl.includes(w) ? 1 : 0), 0)
            + (wanted.includes(tl) ? 2 : 0);
          if (score > bestScore) { bestScore = score; bestBank = b; }
        }
      }
      if (bestBank) {
        setActiveBank(bestBank.id);
        setSession(null);
        setTopicFilter('All');
      }
    };
    window.addEventListener('csmadeeasy:mcq-topic', onTopic);
    return () => window.removeEventListener('csmadeeasy:mcq-topic', onTopic);
  }, []);

  function startQuiz() {
    const pool = topicFilter === 'All'
      ? bank.questions
      : bank.questions.filter((q) => q.topic === topicFilter);
    // shuffle so repeat sessions differ
    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setSession({ questions: shuffled, label: topicFilter, review: false });
  }

  function startReview() {
    setSession({ questions: missedQuestions, label: 'Missed questions', review: true });
  }

  return (
    <div className="mcq-page">
      <header className="page-head">
        <p className="eyebrow">MCQ Question Bank</p>
        <h2 className="section-title">Test your understanding</h2>
        <p className="page-sub">
          Instant feedback with explanations, the moment you answer. {bank.questions.length} questions in {bank.title}.
        </p>
      </header>

      <div className="mcq-setup card">
        <div className="mcq-controls">
          <label className="mcq-filter">
            <span className="lab-label">Chapter</span>
            <select
              value={activeBank}
              onChange={(e) => { setActiveBank(e.target.value); setSession(null); }}
              aria-label="Choose chapter"
            >
              {mcqBank.map((b) => (
                <option key={b.id} value={b.id}>{b.title} ({b.questions.length})</option>
              ))}
            </select>
          </label>
          <label className="mcq-filter">
            <span className="lab-label">Topic</span>
            <select
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              aria-label="Filter by topic"
            >
              {topics.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </label>
          <div className="mcq-stats-chip">
            <span className="chip">{stats.seen} answered · {stats.right} correct</span>
          </div>
          <button className="btn btn-primary mcq-start" onClick={startQuiz}>
            {session && !session.review ? 'New Session' : 'Start Session'}
          </button>
          {missedQuestions.length > 0 && (
            <button className="btn btn-ghost mcq-start" onClick={startReview}>
              Review missed ({missedQuestions.length})
            </button>
          )}
        </div>
        <p className="mcq-note">
          {session && session.review
            ? `Re-drilling the ${missedQuestions.length} questions you previously missed. Answer one correctly and it leaves this list.`
            : topicFilter === 'All'
              ? `All ${bank.questions.length} questions, shuffled.`
              : `${bank.questions.filter((q) => q.topic === topicFilter).length} questions on ${topicFilter}.`}
        </p>
      </div>

      {session && (
        <Quiz
          key={session.label + session.review + session.questions.length + (session.questions[0]?.id ?? '')}
          questions={session.questions}
          quizId={`mcq-${bank.id}-${session.label}`}
          title={`MCQ Session — ${session.label}`}
          trackId={bank.id}
          onCleared={session.review
            ? () => { clearMcqMissed(bank.id); setSession(null); force((n) => n + 1); }
            : undefined}
        />
      )}
    </div>
  );
}
