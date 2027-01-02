import React, { useEffect, useRef } from 'react';

/* Scrubber plus keyboard control: space plays or pauses, arrows step. */
export default function Transport({ total, current, playing, onSeek, onPlay, onPause, onStep, onBack }) {
  const act = useRef({});
  act.current = { ' ': playing ? onPause : onPlay, ArrowRight: onStep, ArrowLeft: onBack };

  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest?.('input, select, textarea, button')) return;
      const run = act.current[e.key];
      if (run) { e.preventDefault(); run(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <label style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 12, color: 'var(--text-secondary)' }}>
      <input type="range" min={0} max={Math.max(total - 1, 0)} value={current} disabled={!total}
        onChange={(e) => { onPause(); onSeek(Number(e.target.value)); }}
        aria-label="Scrub through steps" style={{ flex: 1, accentColor: 'var(--accent)' }} />
      <span>{total ? `${current + 1} / ${total}` : 'space: play · ← →: step'}</span>
    </label>
  );
}
