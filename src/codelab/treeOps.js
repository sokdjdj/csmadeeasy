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
