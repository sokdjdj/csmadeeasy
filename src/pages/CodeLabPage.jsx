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
  { id: 'tree', name: 'Tree traversal', icon: '⑃', blurb: 'Build a binary search tree, then walk it in pre-, in- and post-order.' },
  { id: 'treeops', name: 'BST, AVL and heap', icon: '△', blurb: 'Insert, search and delete.' },
  { id: 'more', name: 'Applications and growth', icon: '✦', blurb: 'Postfix, brackets, Fibonacci and growth.' },
  { id: 'list', name: 'Linked list', icon: '⇢', blurb: 'Rewire pointers to insert and delete.' },
  { id: 'recursion', name: 'Recursion', icon: '↺', blurb: 'Watch the call stack grow to the base case and unwind — factorial(n).' },
  { id: 'hash', name: 'Hash table', icon: '#', blurb: 'Keys hash straight to buckets — watch collisions chain. The structure behind every database and cache.' },
  { id: 'lru', name: 'LRU cache', icon: '⟳', blurb: 'A fixed-capacity cache that keeps the recently used and evicts the stale — the pattern inside every real system.' },
];

// categories and topics are listed in the order a student would learn them
const GROUPS = [
  ['Sorting and searching', ['searching', 'sorting']],
  ['Data structures', ['list', 'stack', 'queue', 'hash', 'lru']],
  ['Trees and graphs', ['tree', 'treeops', 'dijkstra']],
  ['Problem solving', ['recursion', 'more']],
];
const byId = Object.fromEntries(MODULES.map((m) => [m.id, m]));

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

  const topics = GROUPS.find(([, ids]) => ids.includes(moduleId))[1];

  return (
    <div className="codelab-page">
      <header className="page-head">
        <p className="eyebrow">Code Lab</p>
        <h2 className="section-title">See algorithms move</h2>
        <p className="page-sub">Pick a topic, then play it or step through it.</p>
      </header>

      <nav className="cl-picker" aria-label="Code Lab topics">
        <div className="cl-cats">
          {GROUPS.map(([title, ids]) => (
            <button key={title} aria-pressed={ids === topics} className="cl-cat"
              onClick={() => ids !== topics && setModuleId(ids[0])}>{title}</button>
          ))}
        </div>
        <div className="cl-topics">
          {topics.map((id) => (
            <button key={id} aria-pressed={id === moduleId} className="cl-topic"
              onClick={() => setModuleId(id)}>{byId[id].name}</button>
          ))}
        </div>
        <p className="cl-about">{byId[moduleId].blurb}</p>
      </nav>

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
