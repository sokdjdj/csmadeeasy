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

test('BST and heap operations keep their invariants', async () => {
  const { bstOp, heapOp } = await import('../src/codelab/treeOps.js');
  const apply = (gen) => { let r = gen.next(); while (!r.done) r = gen.next(); return r.value; };
  const inorder = (n) => (n ? [...inorder(n.left), n.v, ...inorder(n.right)] : []);
  let tree = null, heap = [];
  const set = new Set(), bag = [];
  for (let t = 0; t < 2000; t++) {
    const v = 1 + rand(40);
    const op = rand(2) ? 'insert' : 'delete';
    tree = apply(bstOp(tree, op, v));
    set[op === 'insert' ? 'add' : 'delete'](v);
    assert.deepEqual(inorder(tree), [...set].sort((a, b) => a - b));
    heap = apply(heapOp(heap, op, v));
    if (op === 'insert') bag.push(v);
    else if (bag.length) bag.splice(bag.indexOf(Math.max(...bag)), 1);
    assert.equal(heap.length, bag.length);
    assert.ok(heap.every((x, i) => !i || heap[(i - 1) >> 1] >= x));
  }
});

test('postfix, brackets and Fibonacci give the right answers', async () => {
  const m = await import('../src/codelab/moreOps.js');
  assert.equal(m.postfixFrames('5 3 + 2 *').at(-1).note, 'Result: 16');
  assert.equal(m.bracketFrames('{[()]}').at(-1).note, 'Balanced');
  assert.match(m.bracketFrames('(]').at(-1).note, /not balanced/);
  for (const memo of [false, true]) assert.match(m.fibFrames('6', memo).at(-1).note, /returns 8/);
});

test('AVL stays balanced and sorted; linked list matches an array', async () => {
  const { avlOp } = await import('../src/codelab/treeOps.js');
  const { listOp } = await import('../src/codelab/listOps.js');
  const apply = (gen) => { let r = gen.next(); while (!r.done) r = gen.next(); return r.value; };
  const h = (n) => {
    if (!n) return 0;
    const l = h(n.left), r = h(n.right);
    assert.ok(Math.abs(l - r) <= 1, 'unbalanced');
    return 1 + Math.max(l, r);
  };
  const inorder = (n) => (n ? [...inorder(n.left), n.v, ...inorder(n.right)] : []);
  let tree = null, list = [];
  const set = new Set(), arr = [];
  for (let t = 0; t < 2000; t++) {
    const v = 1 + rand(40), at = rand(8), op = rand(5) < 3 ? 'insert' : 'delete';
    tree = apply(avlOp(tree, op, v));
    set[op === 'insert' ? 'add' : 'delete'](v);
    h(tree);
    assert.deepEqual(inorder(tree), [...set].sort((a, b) => a - b));
    list = apply(listOp(list, op, v, at, t));
    if (op === 'insert') arr.splice(Math.min(at, arr.length), 0, v);
    else if (arr.includes(v)) arr.splice(arr.indexOf(v), 1);
    assert.deepEqual(list.map((n) => n.v), arr);
  }
});
