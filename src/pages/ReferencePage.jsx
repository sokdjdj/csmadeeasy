import React, { useMemo, useState } from 'react';
import { referenceData, referenceGroups, referenceSheetNames } from '../data/reference.js';
import './ReferencePage.css';

export default function ReferencePage() {
  const [query, setQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState('all');
  const [activeClass, setActiveClass] = useState('all');

  const q = query.trim().toLowerCase();

  const classes = useMemo(
    () => referenceGroups.map((g) => ({
      ...g,
      members: referenceData.filter((c) => c.group === g.id),
    })).filter((g) => g.members.length > 0),
    []
  );

  const visible = useMemo(() => {
    let base = referenceData;
    if (activeGroup !== 'all') base = base.filter((c) => c.group === activeGroup);
    if (activeClass !== 'all') base = base.filter((c) => c.id === activeClass);
    if (!q) return base;
    return base
      .map((c) => ({
        ...c,
        methods: c.methods.filter((m) =>
          m.sig.toLowerCase().includes(q)
          || m.explain.toLowerCase().includes(q)
          || m.example.toLowerCase().includes(q)
          || c.name.toLowerCase().includes(q)),
      }))
      .filter((c) => c.methods.length > 0 || c.name.toLowerCase().includes(q));
  }, [q, activeGroup, activeClass]);

  const totalMethods = referenceData.reduce((n, c) => n + c.methods.length, 0);
  const shownMethods = visible.reduce((n, c) => n + c.methods.length, 0);

  return (
    <div className="ref-page">
      <header className="page-head">
        <p className="eyebrow">Function Reference</p>
        <h2 className="section-title">Everything you need, nothing you don't</h2>
        <p className="page-sub">
          {totalMethods} entries — keywords, class anatomy, and the methods from every chapter —
          each with a one-line explanation, an example, and where it appears in the tutorials and labs.
        </p>
      </header>

      {/* search — the primary control, HIG: prominent, always visible */}
      <div className="ref-search card" role="search">
        <input
          type="search"
          className="ref-search-input"
          placeholder="Search — try “static”, “writeUTF”, “charAt”…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search the reference"
        />
        {q && (
          <span className="ref-search-count" role="status">
            {shownMethods} match{shownMethods === 1 ? '' : 'es'} for “{query.trim()}”
          </span>
        )}
      </div>

      <div className="ref-layout">
        {/* sticky sidebar: group → class, the way the course itself is organised */}
        <nav className="ref-sidebar" aria-label="Reference sections">
          <button
            className={`ref-side-item${activeGroup === 'all' && activeClass === 'all' ? ' on' : ''}`}
            onClick={() => { setActiveGroup('all'); setActiveClass('all'); }}
          >
            All
          </button>
          {classes.map((g) => (
            <div key={g.id} className="ref-side-group">
              <p className="ref-side-heading">{g.name}</p>
              {g.members.map((c) => {
                const on = activeClass === c.id;
                return (
                  <button
                    key={c.id}
                    className={`ref-side-item${on ? ' on' : ''}`}
                    onClick={() => { setActiveClass(on ? 'all' : c.id); setActiveGroup(g.id); if (on) setActiveGroup('all'); }}
                    aria-current={on ? 'true' : undefined}
                  >
                    <span className="ref-side-icon" aria-hidden="true">{c.icon}</span>
                    {c.name}
                    <span className="ref-side-count">{c.methods.length}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* content column */}
        <div className="ref-content">
          {visible.length === 0 && (
            <div className="card ref-empty">
              Nothing matches “{query.trim()}”. Try a shorter fragment — "int", "next", "write".
            </div>
          )}

          {visible.map((c) => (
            <section key={c.id} className="ref-group" aria-labelledby={`ref-${c.id}`}>
              <div className="ref-group-head">
                <span className="ref-group-icon" aria-hidden="true">{c.icon}</span>
                <div>
                  <h3 className="ref-group-name" id={`ref-${c.id}`}>{c.name}</h3>
                  <p className="ref-group-blurb">{c.blurb}</p>
                </div>
              </div>

              <div className="ref-cards">
                {c.methods.map((m, i) => (
                  <article key={i} className="ref-card card">
                    <div className="ref-card-head">
                      <code className="ref-sig">{m.sig}</code>
                      <span className="ref-return" title="return type">{m.returns}</span>
                    </div>
                    <p className="ref-explain">{m.explain}</p>
                    <div className="ref-example">
                      <code>{m.example}</code>
                      {m.result && <span className="ref-result">→ {m.result}</span>}
                    </div>
                    {m.usedIn.length > 0 && (
                      <div className="ref-used">
                        <span className="ref-used-label">used in</span>
                        {m.usedIn.slice(0, 4).map((sheet) => (
                          <span key={sheet} className="ref-used-chip">{referenceSheetNames[sheet]}</span>
                        ))}
                        {m.usedIn.length > 4 && (
                          <span className="ref-used-chip more" title={m.usedIn.slice(4).map((s) => referenceSheetNames[s]).join(', ')}>
                            +{m.usedIn.length - 4}
                          </span>
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
