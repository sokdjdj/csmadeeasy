import React, { useState } from 'react';
import { weekVideos } from '../data/videos.js';
import './VideoSuggestions.css';

/**
 * The week's curated YouTube video — rendered ONCE per chapter, after the
 * last topic in the week's list. One popular, much-liked video per week,
 * direct link, real thumbnail. Collapsed by default (progressive
 * disclosure): the notes stay the primary content.
 */
export default function VideoSuggestions({ weekId }) {
  const [open, setOpen] = useState(false);
  const v = weekVideos[weekId];
  if (!v) return null;

  const thumb = v.videoId ? `https://i.ytimg.com/vi/${v.videoId}/mqdefault.jpg` : null;

  return (
    <div className="vid-sug week-videos">
      <button
        className="vid-sug-head"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="vid-sug-title">
          <span className="vid-sug-icon" aria-hidden="true">▶</span>
          Video of the week — {v.title}
        </span>
        <span className="topic-chevron">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="vid-sug-list">
          <a className="vid-card" href={v.url} target="_blank" rel="noopener noreferrer">
            <span className="vid-thumb">
              {thumb ? (
                <img src={thumb} alt="" loading="lazy" width="160" height="90" />
              ) : (
                <span className="vid-thumb-fallback" data-channel={v.channel} aria-hidden="true">
                  {v.channel === 'Bro Code' ? 'BC' : v.channel === 'Alex Lee' ? 'AL' : '▶'}
                </span>
              )}
              <span className="vid-thumb-time">{v.length}</span>
            </span>
            <span className="vid-card-body">
              <span className="vid-card-title">{v.title}</span>
              <span className="vid-card-channel">{v.channel} · {v.views}</span>
              <span className="vid-card-why">{v.why}</span>
            </span>
          </a>
        </div>
      )}
    </div>
  );
}
