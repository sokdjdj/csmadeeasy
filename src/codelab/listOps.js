// Linked list of { id, v }. pending: a node not yet in the chain; skip: bypassed index.
export function* listOp(start, op, v, at, id) {
  const list = [...start];
  const show = (note, extra) => ({ list: [...list], note, ...extra });
  if (op === 'insert') {
    const i = Math.min(Math.max(at, 0), list.length);
    const node = { id, v };
    for (let k = 0; k < i; k++) yield show(`Walk to index ${k}`, { hl: k });
    yield show(`Create a node holding ${v}`, { pending: { node, at: i } });
    yield show('Point the new node at what comes next', { pending: { node, at: i, next: true } });
    yield show(i ? 'Point the previous node at the new node' : 'Move head to the new node',
      { pending: { node, at: i, next: true, prev: true } });
    list.splice(i, 0, node);
    yield show(`${v} is in the list`, { hl: i });
  } else {
    let i = 0;
    for (; i < list.length && list[i].v !== v; i++) yield show(`${list[i].v} is not ${v}: follow next`, { hl: i });
    if (i === list.length) yield show(`${v} is not in the list`);
    else {
      yield show(`Found ${v}`, { hl: i });
      yield show(i ? 'Previous node skips over it' : 'Head moves to the second node', { skip: i, hl: i });
      list.splice(i, 1);
      yield show('Nothing points to it, so it is garbage collected');
    }
  }
  return list;
}
