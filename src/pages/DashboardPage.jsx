import React, { useMemo, useState } from 'react';
import { mcqBankWithIds as mcqBank } from '../data/mcq-ids.js';
import { notesData } from '../data/notes.js';
import { getProgress, getMcqStats, getSrQueue } from '../lib/progress.js';
import './DashboardPage.css';

const DAY = 86400000;

export default function DashboardPage() {
  const [, force] = useState(0);
  const progress = useMemo(() => {
    force(void 0);
    return getProgress();
  }, [force]);

  // ---- chapter accuracy (from per-bank mcq stats) ----
  const chapters = useMemo(() => mcqBank.map((b) => {
    const s = getMcqStats(b.id);
    const accuracy = s.seen > 0 ? Math.round((s.right / s.seen) * 100) : null;
    return { id: b.id, title: b.title, seen: s.seen, right: s.right, accuracy, missed: s.wrongIds.length };
  }), [progress]);

  // ---- topic accuracy (each question's topic, from attempt granularity) ----
  const topics = useMemo(() => {
    const agg = {};
    for (const bank of mcqBank) {
      for (const q of bank.questions) {
        const key = `${bank.id}|${q.topic}`;
        const acc = (agg[key] = agg[key] || { bankId: bank.id, topic: q.topic, seen: 0, right: 0 });
        // only counts if the bank has activity (approximation from bank stats
        // is too coarse — derive from per-question attempts where present)
        void acc;
      }
    }
    // real numbers from the attempt log
    const log = getProgress().attempts || {};
    for (const [attemptKey, attempts] of Object.entries(log)) {
      const [bankId, questionId] = attemptKey.split('/');
      const bank = mcqBank.find((b) => b.id === bankId);
      if (!bank) continue;
      const q = bank.questions.find((x) => x.id === questionId);
      const topic = q ? q.topic : 'unknown';
      const key = `${bankId}|${topic}`;
      const acc = (agg[key] = agg[key] || { bankId, topic, seen: 0, right: 0 });
      for (const a of attempts) {
        acc.seen += 1;
        if (a.correct) acc.right += 1;
      }
    }
    return Object.values(agg)
      .filter((t) => t.seen > 0)
      .map((t) => ({ ...t, accuracy: Math.round((t.right / t.seen) * 100) }))
      .sort((a, b) => a.accuracy - b.accuracy);
  }, [progress]);

  // ---- weakest topics: lowest accuracy with at least 3 attempts ----
  const weakest = topics.filter((t) => t.seen >= 3).slice(0, 5);

  // ---- spaced repetition queue ----
  const srQueue = useMemo(() => getSrQueue(), [progress]);
  const now = Date.now();
  const dueNow = srQueue.filter((q) => q.due <= now);
  const upcoming = srQueue.filter((q) => q.due > now).slice(0, 6);

  // ---- overall numbers ----
  const totalSeen = chapters.reduce((n, c) => n + c.seen, 0);
  const totalRight = chapters.reduce((n, c) => n + c.right, 0);
  const allTopics = notesData.flatMap((w) => w.chapters.flatMap((c) => c.topics));
  const doneCount = (progress.topicsDone || []).length;
  const quizCount = Object.keys(progress.quizzes || {}).length;

  const fmtDue = (due) => {
    const days = Math.ceil((due - now) / DAY);
    if (days <= 0) return 'due now';
    if (days === 1) return 'due tomorrow';
    return `due in ${days}d`;
  };

  return (
    <div className="dash-page">
      <header className="page-head">
        <p className="eyebrow">Progress</p>
        <h2 className="section-title">Where you stand</h2>
        <p className="page-sub">
          Everything below comes from your own practice in this browser.
        </p>
      </header>

      {/* headline numbers */}
      <div className="dash-overview">
        <div className="card dash-stat">
          <span className="dash-stat-value">{totalSeen > 0 ? Math.round((totalRight / totalSeen) * 100) : '—'}%</span>
          <span className="dash-stat-label">overall accuracy</span>
        </div>
        <div className="card dash-stat">
          <span className="dash-stat-value">{totalSeen}</span>
          <span className="dash-stat-label">questions answered</span>
        </div>
        <div className="card dash-stat">
          <span className="dash-stat-value">{doneCount}<span className="dash-stat-total">/{allTopics.length}</span></span>
          <span className="dash-stat-label">notes topics completed</span>
        </div>
        <div className="card dash-stat">
          <span className="dash-stat-value">{quizCount}</span>
          <span className="dash-stat-label">quizzes finished</span>
        </div>
      </div>

      {/* accuracy by chapter */}
      <section className="dash-section">
        <h3 className="dash-section-title">Accuracy by chapter</h3>
        <div className="card dash-chapters">
          {chapters.map((c) => (
            <div key={c.id} className="dash-chapter-row">
              <span className="dash-chapter-name">{c.title}</span>
              <div className="exam-bar">
                <div
                  className={`dash-bar-fill${c.accuracy != null && c.accuracy < 50 ? ' low' : ''}`}
                  style={{ width: `${c.accuracy ?? 0}%` }}
                />
              </div>
              <span className="dash-chapter-frac">
                {c.accuracy != null ? `${c.accuracy}% · ${c.seen} answered` : 'not started'}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* weakest topics */}
      <section className="dash-section">
        <h3 className="dash-section-title">Weakest topics</h3>
        {weakest.length > 0 ? (
          <div className="card dash-weaklist">
            {weakest.map((t) => (
              <div key={t.bankId + t.topic} className="dash-weak-row">
                <span className="dash-weak-topic">{t.topic}</span>
                <span className="dash-weak-acc">{t.accuracy}%</span>
                <span className="dash-weak-seen">{t.seen} attempts</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="card dash-empty-note">
            Answer at least 3 questions on a topic and your weakest areas appear here.
          </p>
        )}
      </section>

      {/* spaced repetition */}
      <section className="dash-section">
        <h3 className="dash-section-title">Review queue</h3>
        <p className="dash-sr-explain">
          Missed questions return until you answer them right twice — the queue below
          schedules them at growing intervals.
        </p>
        {srQueue.length === 0 ? (
          <p className="card dash-empty-note">
            Nothing to review — miss some questions and they'll queue here.
          </p>
        ) : (
          <div className="card dash-sr">
            {dueNow.length > 0 && (
              <>
                <p className="dash-sr-due">{dueNow.length} question{dueNow.length > 1 ? 's' : ''} due now</p>
                <a className="btn btn-primary" href="#/mcq">Review in the MCQ Bank →</a>
              </>
            )}
            {upcoming.length > 0 && (
              <ul className="dash-sr-upcoming">
                {upcoming.map((q) => {
                  const bank = mcqBank.find((b) => b.id === q.bankId);
                  return (
                    <li key={q.key} className="dash-sr-row">
                      <span className="dash-sr-chapter">{bank ? bank.title : q.bankId}</span>
                      <span className="dash-sr-when">{fmtDue(q.due)}</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
