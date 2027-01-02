import test from 'node:test';
import assert from 'node:assert/strict';
import * as A from '../src/codelab/algorithms.js';

const rand = (n) => Math.floor(Math.random() * n);

test('every sort ends with the sorted input', () => {
  for (const name of ['bubble', 'selection', 'insertion', 'shell', 'merge', 'quick', 'heap']) {
    for (let t = 0; t < 100; t++) {
      const input = Array.from({ length: 2 + rand(20) }, () => 1 + rand(20));
      const last = [...A[`${name}SortFrames`](input)].at(-1);
      assert.deepEqual(last.array, [...input].sort((a, b) => a - b), name);
    }
  }
});

test('Dijkstra and A* agree on cost; BFS and DFS reach the target', () => {
  for (let t = 0; t < 100; t++) {
    const nodes = [...Array(8).keys()];
    const pos = Object.fromEntries(nodes.map((n) => [n, { x: rand(100), y: rand(100) }]));
    const edges = nodes.slice(1).map((n) => ({ from: rand(n), to: n, weight: 1 + rand(9) }));
    edges.push({ from: 0, to: 7, weight: 20 });
    const graph = { nodes, edges, pos };
    const end = (gen) => [...gen(graph, 0, 7)].at(-1);
    const cost = (f) => f.dist[7];
    assert.equal(cost(end(A.astarFrames)), cost(end(A.dijkstraFrames)));
    for (const gen of [A.bfsFrames, A.dfsFrames]) assert.equal(end(gen).path.at(-1), 7);
  }
});
