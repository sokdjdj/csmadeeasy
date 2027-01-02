// BST: nodes are { id, v, left, right }. Heap: a plain array. Generators yield
// { root | heap, hl: ids or indices, note } and return the new structure.
const copy = (n) => n && { ...n, left: copy(n.left), right: copy(n.right) };

export function* bstOp(start, op, v) {
  let root = copy(start);
  const show = (note, ...hl) => ({ root: copy(root), hl, note });
  let node = root, parent = null;
  while (node && node.v !== v) {
    const side = v < node.v ? 'left' : 'right';
    yield show(`${v} ${v < node.v ? '<' : '>'} ${node.v}: go ${side}`, node.id);
    parent = node;
    node = node[side];
  }
  const replace = (old, next) => {
    if (!parent) root = next;
    else parent[parent.left === old ? 'left' : 'right'] = next;
  };
  if (op === 'search') yield show(node ? `Found ${v}` : `${v} is not in the tree`, node?.id);
  else if (op === 'insert') {
    if (node) yield show(`${v} is already in the tree`, node.id);
    else {
      const added = { id: v, v, left: null, right: null };
      if (!parent) root = added;
      else parent[v < parent.v ? 'left' : 'right'] = added;
      yield show(`Insert ${v} in the empty spot`, v);
    }
  } else if (!node) yield show(`${v} is not in the tree`);
  else if (node.left && node.right) {
    let p = node, s = node.right;
    yield show(`${v} has two children: find the smallest value on its right`, node.id);
    while (s.left) { p = s; s = s.left; yield show(`Go left to ${s.v}`, node.id, s.id); }
    p[p === node ? 'right' : 'left'] = s.right;
    // the successor node moves up into the removed node's place
    s.left = node.left;
    s.right = node.right;
    replace(node, s);
    yield show(`${s.v} takes the place of ${v}`, s.id);
  } else {
    yield show(`Remove ${v}: its parent adopts its child, if any`, node.id);
    replace(node, node.left || node.right);
    yield show(`${v} removed`);
  }
  return root;
}

export function* heapOp(start, op, v) {
  const a = [...start];
  const show = (note, ...hl) => ({ heap: [...a], hl, note });
  const swap = (i, j) => { [a[i], a[j]] = [a[j], a[i]]; };
  if (op === 'insert') {
    let i = a.push(v) - 1;
    yield show(`Add ${v} at the end`, i);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p] >= a[i]) break;
      swap(i, p);
      yield show(`${a[p]} > ${a[i]}: sift up`, p, i);
      i = p;
    }
  } else if (a.length) {
    yield show(`Remove the maximum, ${a[0]}`, 0);
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      yield show(`Move the last value, ${last}, to the root`, 0);
      for (let i = 0; ;) {
        let big = i;
        for (const c of [2 * i + 1, 2 * i + 2]) if (c < a.length && a[c] > a[big]) big = c;
        if (big === i) break;
        swap(i, big);
        yield show(`Sift down: swap with the larger child, ${a[i]}`, i, big);
        i = big;
      }
    }
  }
  yield show('Done');
  return a;
}

// AVL: a normal BST insert or delete, then rotate until every node is balanced
const height = (n) => (n ? 1 + Math.max(height(n.left), height(n.right)) : 0);
const lean = (n) => height(n.left) - height(n.right);
const rotate = (n, side) => { // side 'right' lifts the left child
  const other = side === 'right' ? 'left' : 'right';
  const up = n[other];
  n[other] = up[side];
  up[side] = n;
  return up;
};
function deepestUnbalanced(n, parent = null, key = null) {
  if (!n) return null;
  return deepestUnbalanced(n.left, n, 'left') || deepestUnbalanced(n.right, n, 'right')
    || (Math.abs(lean(n)) > 1 ? { n, parent, key } : null);
}

export function* avlOp(start, op, v) {
  let root = yield* bstOp(start, op, v);
  const show = (note, ...hl) => ({ root: copy(root), hl, note });
  for (let bad = deepestUnbalanced(root); bad; bad = deepestUnbalanced(root)) {
    const { n, parent, key } = bad;
    const side = lean(n) > 0 ? 'left' : 'right';
    const to = side === 'left' ? 'right' : 'left';
    const child = n[side];
    yield show(`${n.v} is ${side}-heavy by 2`, n.id);
    if (side === 'left' ? lean(child) < 0 : lean(child) > 0) {
      n[side] = rotate(child, side);
      yield show(`Zig-zag: first rotate ${child.v} ${side}`, n[side].id);
    }
    const up = rotate(n, to);
    if (parent) parent[key] = up;
    else root = up;
    yield show(`Rotate ${n.v} ${to}: ${up.v} moves up`, up.id);
  }
  return root;
}
