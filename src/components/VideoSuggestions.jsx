import React, { useState } from 'react';
import { weekVideos, topicVideoPool } from '../data/videos.js';
import './VideoSuggestions.css';

/**
 * Up to three curated YouTube suggestions below a notes topic — the week's
 * pool, so every topic in a chapter shows the same consistent set.
 * Quiet by default (a single collapsed row) — expands on demand, per
 * progressive disclosure: the notes stay the primary content.
 * Entries with a confirmed videoId show the real YouTube thumbnail;
 * others show a consistent channel-styled tile.
 */
export default function VideoSuggestions({ topicId }) {
  const [open, setOpen] = useState(false);
  const poolKey = topicVideoPool[topicId];
  const videos = poolKey ? weekVideos[poolKey] : null;
  if (!videos || videos.length === 0) return null;

  return (
    <div className="vid-sug">
      <button
        className="vid-sug-head"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="vid-sug-title">
          <span className="vid-sug-icon" aria-hidden="true">▶</span>
          Watch this week explained — {videos.length} curated video{videos.length > 1 ? 's' : ''}
        </span>
        <span className="topic-chevron">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="vid-sug-list">
          {videos.map((v, i) => {
            const thumb = v.videoId
              ? `https://i.ytimg.com/vi/${v.videoId}/mqdefault.jpg`
              : null;
            return (
              <a
                key={i}
                className="vid-card"
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
              >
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
                  <span className="vid-card-channel">{v.channel}{v.views !== '—' ? ` · ${v.views} views` : ''}</span>
                  <span className="vid-card-why">{v.why}</span>
                </span>
              </a>
            );
          })}
          <p className="vid-sug-note">
            Picked for teaching quality and engagement — Alex Lee for calm
            course-paced explanations, Bro Code for high-energy topic drills.
          </p>
        </div>
      )}
    </div>
  );
}
