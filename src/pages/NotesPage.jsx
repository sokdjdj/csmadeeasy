import React, { useMemo, useState } from 'react';
import { notesData } from '../data/notes.js';
import { mcqBank } from '../data/mcq.js';
import NotesBlocks from '../components/NotesBlocks.jsx';
import Quiz from '../components/Quiz.jsx';
import VideoSuggestions from '../components/VideoSuggestions.jsx';
import { isTopicDone, markTopicDone } from '../lib/progress.js';
import './NotesPage.css';

export default function NotesPage() {
  const [openTopic, setOpenTopic] = useState(null);
  const [, force] = useState(0);
  const [query, setQuery] = useState('');

  const allTopics = useMemo(
    () => notesData.flatMap((w) => w.chapters.flatMap((c) => c.topics.map((t) => ({ ...t, week: w.week, chapter: c.title })))),
    []
  );
  const doneCount = allTopics.filter((t) => isTopicDone(t.id)).length;

  // search: match topic title or any text block content
  const q = query.trim().toLowerCase();
  const weeks = useMemo(() => {
    if (!q) return notesData;
    const textOf = (blocks) => (blocks || [])
      .map((b) => [b.text, b.title, b.code, b.caption, ...(b.items || []), ...(b.head || [])].filter(Boolean).join(' '))
      .join(' ')
      .toLowerCase();
    return notesData
      .map((w) => ({
        ...w,
        chapters: w.chapters
          .map((c) => ({ ...c, topics: c.topics.filter((t) =>
            t.title.toLowerCase().includes(q) || textOf(t.blocks).includes(q)) }))
          .filter((c) => c.topics.length > 0),
      }))
      .filter((w) => w.chapters.length > 0);
  }, [q]);

  const matchCount = q
    ? weeks.reduce((n, w) => n + w.chapters.reduce((m, c) => m + c.topics.length, 0), 0)
    : allTopics.length;

  function goToMcq(topicName) {
    const bank = mcqBank[0];
    // find which bank has a matching topic, best-effort: match on topic name words
    window.location.hash = '/mcq';
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('csmadeeasy:mcq-topic', { detail: topicName }));
    }, 60);
    void bank;
  }

  return (
    <div className="notes-page">
      <header className="page-head">
        <p className="eyebrow">Study Notes</p>
        <h2 className="section-title">Understand the concept, not just the syntax</h2>
        <p className="page-sub">
          Organised week by week, each chapter broken into topics, each topic ending with a pop quiz.
          Progress: {doneCount} of {allTopics.length} topics completed.
        </p>
      </header>

      <div className="notes-search" role="search">
        <input
          type="search"
          className="notes-search-input"
          placeholder={`Search ${allTopics.length} topics — try "bubble sort", "static", "EOF"…`}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpenTopic(null); }}
          aria-label="Search topics"
        />
        {q && (
          <span className="notes-search-count">
            {matchCount} topic{matchCount === 1 ? '' : 's'} match “{query.trim()}”
          </span>
        )}
      </div>

      {weeks.length === 0 && (
        <div className="card quiz-empty">
          No topic matches “{query.trim()}”. Try a shorter word — or check the MCQ Bank for drills.
        </div>
      )}

      {weeks.map((week) => (
        <section key={week.id} className="week-section">
          <div className="week-head">
            <span className="chip chip-accent">Week {week.week}</span>
            <div>
              <h3 className="week-title">{week.title}</h3>
              <p className="week-subtitle">{week.subtitle}</p>
            </div>
          </div>

          {week.chapters.map((ch) => (
            <div key={ch.id} className="chapter-block">
              {week.chapters.length > 1 && <h4 className="chapter-title">{ch.title}</h4>}
              <nav className="topic-list" aria-label="Topics">
                {ch.topics.map((topic, ti) => {
                  const open = openTopic === topic.id;
                  const done = isTopicDone(topic.id);
                  return (
                    <div key={topic.id} className={`topic-row${open ? ' open' : ''}`}>
                      <button
                        className="topic-head"
                        aria-expanded={open}
                        onClick={() => setOpenTopic(open ? null : topic.id)}
                      >
                        <span className={`topic-index${done ? ' done' : ''}`}>{done ? '✓' : ti + 1}</span>
                        <span className="topic-name">{topic.title}</span>
                        <span className="topic-chevron">{open ? '−' : '+'}</span>
                      </button>
                      {open && (
                        <div className="topic-body card">
                          <p className="topic-goal">{topic.goal}</p>
                          <NotesBlocks blocks={topic.blocks} />
                          <div className="topic-done-row">
                            <button
                              className="btn btn-ghost"
                              onClick={() => { markTopicDone(topic.id); force((n) => n + 1); }}
                            >
                              {done ? 'Topic completed ✓' : 'Mark topic as completed'}
                            </button>
                            <TopicLinks week={week} topic={topic} onMcq={goToMcq} />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>
              {/* the week's curated videos — one section after the last topic */}
              <VideoSuggestions weekId={ch.id} />
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

/** Deep links: drill this topic in the MCQ Bank / watch related algorithms in Code Lab. */
function TopicLinks({ week, topic, onMcq }) {
  const codeLabTopics = {
    'ch5-algorithms': [
      { label: 'Watch bubble sort run', hash: '/codelab' },
      { label: 'Watch binary search halve', hash: '/codelab' },
    ],
    'ch5-basics': [{ label: 'See arrays index in Code Lab', hash: '/codelab' }],
  };
  const links = codeLabTopics[topic.id] || [];
  return (
    <div className="topic-links">
      <button className="topic-link" onClick={() => onMcq(topic.title.split('—')[0].trim())}>
        Drill this chapter in the MCQ Bank →
      </button>
      {links.map((l) => (
        <a key={l.label} className="topic-link" href={`#${l.hash}`} onClick={(e) => { e.preventDefault(); window.location.hash = l.hash; }}>
          {l.label} →
        </a>
      ))}
    </div>
  );
}
