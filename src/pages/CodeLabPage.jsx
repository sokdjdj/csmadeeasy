import React, { useState } from 'react';
import ArrayLab from '../components/ArrayLab.jsx';
import GraphLab from '../components/GraphLab.jsx';
import StructuresLab from '../components/StructuresLab.jsx';
import TreesLab from '../components/TreesLab.jsx';
import ExtrasLab from '../components/ExtrasLab.jsx';
import TreeOpsLab from '../codelab/TreeOpsLab.jsx';
import MoreLab from '../codelab/MoreLab.jsx';
import ListLab from '../codelab/ListLab.jsx';
import './CodeLabPage.css';

const MODULES = [
  { id: 'sorting', name: 'Sorting', icon: '⇅', blurb: 'Bubble, insertion, selection, shell, merge, quick and heap sort — step through every comparison.' },
  { id: 'searching', name: 'Searching', icon: '◎', blurb: 'Linear vs binary search: watch the search range halve in real time.' },
  { id: 'dijkstra', name: 'Graph search', icon: '◇', blurb: 'Dijkstra, A*, BFS and DFS on three editable maps.' },
  { id: 'stack', name: 'Stack', icon: '▤', blurb: 'push and pop — last in, first out. Build your own operation sequence.' },
  { id: 'queue', name: 'Queue', icon: '⇉', blurb: 'offer and poll — first in, first out. Compare with the stack side by side.' },
  { id: 'tree', name: 'Trees & Traversal', icon: '⑃', blurb: 'Build a binary search tree, then walk it in pre-, in- and post-order.' },
  { id: 'treeops', name: 'BST, AVL and heap', icon: '△', blurb: 'Insert, search and delete.' },
  { id: 'more', name: 'Applications', icon: '✦', blurb: 'Postfix, brackets, Fibonacci and growth.' },
  { id: 'list', name: 'Linked list', icon: '⇢', blurb: 'Rewire pointers to insert and delete.' },
  { id: 'recursion', name: 'Recursion', icon: '↺', blurb: 'Watch the call stack grow to the base case and unwind — factorial(n).' },
  { id: 'hash', name: 'Hash Table', icon: '#', blurb: 'Keys hash straight to buckets — watch collisions chain. The structure behind every database and cache.' },
  { id: 'lru', name: 'LRU Cache', icon: '⟳', blurb: 'A fixed-capacity cache that keeps the recently used and evicts the stale — the pattern inside every real system.' },
];

const GROUPS = [
  ['Sorting and searching', ['sorting', 'searching']],
  ['Graphs and trees', ['dijkstra', 'tree', 'treeops']],
  ['Data structures and recursion', ['stack', 'queue', 'hash', 'list', 'lru', 'recursion', 'more']],
];

export default function CodeLabPage() {
  // the open module lives in the link: #/codelab?lab=stack
  const [moduleId, setId] = useState(() => {
    const lab = new URLSearchParams(window.location.hash.split('?')[1]).get('lab');
    return MODULES.some((m) => m.id === lab) ? lab : 'sorting';
  });
  const setModuleId = (id) => {
    window.history.replaceState(null, '', `#/codelab?lab=${id}`);
    setId(id);
  };

  return (
    <div className="codelab-page">
      <header className="page-head">
        <p className="eyebrow">Code Lab</p>
        <h2 className="section-title">See algorithms move</h2>
        <p className="page-sub">
          Beyond the syllabus, for intuition. Adjust the number of items, control the speed, slow it to a
          crawl, and step through single iterations.
        </p>
      </header>

      {GROUPS.map(([title, ids]) => (
        <nav key={title} aria-label={title}>
          <h3 className="cl-group">{title}</h3>
          <div className="cl-module-grid">
        {MODULES.filter((m) => ids.includes(m.id)).map((m) => (
          <button
            key={m.id}
            className={`cl-module${moduleId === m.id ? ' active' : ''}`}
            onClick={() => setModuleId(m.id)}
            aria-pressed={moduleId === m.id}
          >
            <span className="cl-module-icon" aria-hidden="true">{m.icon}</span>
            <span className="cl-module-name">{m.name}</span>
            <span className="cl-module-blurb">{m.blurb}</span>
            {moduleId === m.id && <span className="sr-only"> (selected)</span>}
          </button>
        ))}
          </div>
        </nav>
      ))}

      <div className="cl-stage">
        {moduleId === 'sorting' && <ArrayLab mode="sort" />}
        {moduleId === 'searching' && <ArrayLab mode="search" />}
        {moduleId === 'dijkstra' && <GraphLab />}
        {moduleId === 'stack' && <StructuresLab mode="stack" />}
        {moduleId === 'queue' && <StructuresLab mode="queue" />}
        {moduleId === 'tree' && <TreesLab mode="tree" />}
        {moduleId === 'treeops' && <TreeOpsLab />}
        {moduleId === 'more' && <MoreLab />}
        {moduleId === 'list' && <ListLab />}
        {moduleId === 'recursion' && <TreesLab mode="recursion" />}
        {moduleId === 'hash' && <ExtrasLab mode="hash" />}
        {moduleId === 'lru' && <ExtrasLab mode="lru" />}
      </div>
    </div>
  );
}
