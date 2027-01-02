// Step-generation algorithms for the Code Lab visualizers.
// Each algorithm is a generator function that yields "frames".
// The playback components animate frames at a chosen speed.

// ---------- sorting ----------
export function* bubbleSortFrames(a) {
  const arr = [...a];
  const n = arr.length;
  const sorted = [];
  const stats = { comparisons: 0, swaps: 0 };
  const vars = () => ({ swapped: null, pass: null, i: null, a: [...arr] });
  for (let i = 0; i < n - 1; i++) {
    let swappedThisPass = false;
    for (let j = 0; j < n - 1 - i; j++) {
      stats.comparisons++;
      yield { array: [...arr], indices: { j: j, k: j + 1 }, sorted: [...sorted],
              note: `Compare ${arr[j]} and ${arr[j + 1]}`, stats: { ...stats },
              javaLine: 5, vars: { swapped: swappedThisPass, pass: i + 1, i: j, a: [...arr] } };
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        stats.swaps++;
        swappedThisPass = true;
        yield { array: [...arr], indices: { j: j, k: j + 1 }, sorted: [...sorted],
                note: `${arr[j + 1]} > ${arr[j]} — swap them`, swapped: true, stats: { ...stats },
                javaLine: 6, vars: { swapped: true, pass: i + 1, i: j, a: [...arr] } };
      }
    }
    sorted.push(n - 1 - i);
    // EARLY EXIT: a full pass with no swaps means the array is already in
    // order — every remaining position locks in at once
    if (!swappedThisPass) {
      for (let k = n - 2 - i; k >= 0; k--) sorted.push(k);
      yield { array: [...arr], indices: {}, sorted: [...sorted],
              note: `No swaps this pass — already in order. Early exit: everything is sorted.`, stats: { ...stats },
              javaLine: 12, vars: { swapped: false, pass: i + 1, i: null, a: [...arr] } };
      return;
    }
    yield { array: [...arr], indices: {}, sorted: [...sorted],
            note: `Position ${n - i} locked in — largest remaining value bubbled to the end`, stats: { ...stats },
            javaLine: 12, vars: { swapped: swappedThisPass, pass: i + 1, i: null, a: [...arr] } };
  }
  sorted.push(0);
  yield { array: [...arr], indices: {}, sorted: [...sorted], note: 'Sorted!', stats: { ...stats },
          javaLine: 13, vars: vars() };
}

export function* selectionSortFrames(a) {
  const arr = [...a];
  const n = arr.length;
  const sorted = [];
  const stats = { comparisons: 0, swaps: 0 };
  for (let i = 0; i < n - 1; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
      stats.comparisons++;
      yield { array: [...arr], indices: { j: min, k: j }, sorted: [...sorted],
              note: `Is ${arr[j]} smaller than current min ${arr[min]}?`, stats: { ...stats } };
      if (arr[j] < arr[min]) min = j;
    }
    if (min !== i) {
      [arr[i], arr[min]] = [arr[min], arr[i]];
      stats.swaps++;
    }
    sorted.push(i);
    yield { array: [...arr], indices: {}, sorted: [...sorted],
            note: `Swapped min ${arr[i]} into position ${i}`, stats: { ...stats } };
  }
  sorted.push(n - 1);
  yield { array: [...arr], indices: {}, sorted: [...sorted], note: 'Sorted!', stats: { ...stats } };
}

export function* insertionSortFrames(a) {
  const arr = [...a];
  const n = arr.length;
  const sorted = [0];
  const stats = { comparisons: 0, swaps: 0 };
  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;
    yield { array: [...arr], indices: { j: i }, sorted: [...sorted],
            note: `Take ${key} — insert it into the sorted left portion`, stats: { ...stats } };
    while (j >= 0 && arr[j] > key) {
      stats.comparisons++;
      arr[j + 1] = arr[j];
      stats.swaps++;
      yield { array: [...arr], indices: { j: j, k: j + 1 }, sorted: [...sorted],
              note: `${arr[j]} > ${key} — shift it right`, stats: { ...stats } };
      j--;
    }
    // the ENDING comparison: the check that failed and stopped the loop.
    // (skipped only when j ran off the left edge — no element was compared)
    if (j >= 0) stats.comparisons++;
    arr[j + 1] = key;
    sorted.push(i);
    yield { array: [...arr], indices: { j: j + 1 }, sorted: [...sorted],
            note: `${key} settles at position ${j + 1}`, stats: { ...stats } };
  }
  yield { array: [...arr], indices: {}, sorted: [...sorted], note: 'Sorted!', stats: { ...stats } };
}

export function* mergeSortFrames(a) {
  const arr = [...a];
  const stats = { comparisons: 0, swaps: 0, merges: 0 };
  yield* mergeSort(arr, 0, arr.length - 1, stats);
  yield { array: [...arr], indices: {}, sorted: arr.map((_, i) => i), note: 'Sorted!', stats: { ...stats } };
}

function* mergeSort(arr, lo, hi, stats) {
  if (lo >= hi) return;
  const mid = Math.floor((lo + hi) / 2);
  yield { array: [...arr], indices: { range: [lo, hi] },
          note: `Split [${arr.slice(lo, hi + 1)}] at position ${mid}`, stats: { ...stats } };
  yield* mergeSort(arr, lo, mid, stats);
  yield* mergeSort(arr, mid + 1, hi, stats);
  const left = arr.slice(lo, mid + 1);
  const right = arr.slice(mid + 1, hi + 1);
  let i = 0, j = 0, k = lo;
  while (i < left.length && j < right.length) {
    stats.comparisons++;
    arr[k] = left[i] <= right[j] ? left[i++] : right[j++];
    stats.merges++;
    yield { array: [...arr], indices: { j: k }, range: [lo, hi],
            note: `Merge: place ${arr[k]} at position ${k}`, stats: { ...stats } };
    k++;
  }
  while (i < left.length)  { arr[k++] = left[i++];  stats.merges++; yield { array: [...arr], indices: { j: k - 1 }, note: `Copy remaining ${arr[k - 1]}`, stats: { ...stats } }; }
  while (j < right.length) { arr[k++] = right[j++]; stats.merges++; yield { array: [...arr], indices: { j: k - 1 }, note: `Copy remaining ${arr[k - 1]}`, stats: { ...stats } }; }
}

export function* quickSortFrames(a) {
  const arr = [...a];
  const stats = { comparisons: 0, swaps: 0 };
  yield* quickSort(arr, 0, arr.length - 1, stats);
  yield { array: [...arr], indices: {}, sorted: arr.map((_, i) => i), note: 'Sorted!', stats: { ...stats } };
}

function* quickSort(arr, lo, hi, stats) {
  if (lo >= hi) return;
  const pivot = arr[hi];
  yield { array: [...arr], indices: { j: hi, pivot: true },
          note: `Pivot = ${pivot} (last element)`, stats: { ...stats } };
  let i = lo;
  for (let j = lo; j < hi; j++) {
    stats.comparisons++;
    yield { array: [...arr], indices: { j: i, k: j, pivot: hi },
            note: `Is ${arr[j]} < pivot ${pivot}?`, stats: { ...stats } };
    if (arr[j] < pivot) {
      if (i !== j) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
        stats.swaps++;
        yield { array: [...arr], indices: { j: i, k: j, pivot: hi },
                note: `${arr[i]} < pivot — swap into left partition`, stats: { ...stats } };
      }
      i++;
    }
  }
  [arr[i], arr[hi]] = [arr[hi], arr[i]];
  stats.swaps++;
  yield { array: [...arr], indices: { j: i, pivot: i, sorted: [i] },
          note: `Pivot ${arr[i]} lands at its final position ${i} — it is now sorted`, stats: { ...stats } };
  yield* quickSort(arr, lo, i - 1, stats);
  yield* quickSort(arr, i + 1, hi, stats);
}

// ---------- searching ----------
export function* linearSearchFrames(a, target) {
  const arr = [...a];
  for (let i = 0; i < arr.length; i++) {
    yield { array: [...arr], indices: { j: i }, note: `Check index ${i}: ${arr[i]} vs ${target}`,
            javaLine: 2, vars: { i, key: target, 'a[i]': arr[i] } };
    if (arr[i] === target) {
      yield { array: [...arr], indices: { j: i, found: i }, note: `Found ${target} at index ${i} — after ${i + 1} checks`,
              javaLine: 3, vars: { i, key: target, 'a[i]': arr[i], 'return': i } };
      return;
    }
  }
  yield { array: [...arr], indices: {}, note: `${target} is not in the array — ${arr.length} checks`,
          javaLine: 5, vars: { key: target, 'return': -1 } };
}

export function* binarySearchFrames(a, target) {
  const arr = [...a];
  let lo = 0, hi = arr.length - 1;
  yield { array: [...arr], indices: {}, note: `Start: low = 0, high = ${hi}`,
          javaLine: 1, vars: { low: 0, high: hi, key: target } };
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    yield { array: [...arr], indices: { j: mid }, range: [lo, hi], note: `Search [${lo}..${hi}] — middle is ${arr[mid]} vs ${target}`,
            javaLine: 3, vars: { low: lo, high: hi, mid, key: target, 'a[mid]': arr[mid] } };
    if (arr[mid] === target) {
      yield { array: [...arr], indices: { j: mid, found: mid }, note: `Found ${target} at index ${mid}`,
              javaLine: 4, vars: { low: lo, high: hi, mid, key: target, 'return': mid } };
      return;
    }
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
    yield { array: [...arr], indices: {}, range: [lo, hi], note: `Range narrows to [${lo}..${hi}]`,
            javaLine: arr[mid] < target ? 6 : 5, vars: { low: lo, high: hi, key: target } };
  }
  yield { array: [...arr], indices: {}, note: `${target} is not in the array`,
          javaLine: 8, vars: { key: target, 'return': -1 } };
}

// ---------- Dijkstra ----------
// Dijkstra step-generator for the Code Lab graph visualizer.
// Graph: { nodes: [ids], edges: [{from, to, weight}] } — undirected for the UI.
// Yields frames describing visited / frontier / current edge / distances.

export function* dijkstraFrames(graph, sourceId, targetId) {
  const nodes = graph.nodes;
  const edges = graph.edges;
  const dist = {};
  const prev = {};
  const visited = new Set();
  const frontier = new Set([sourceId]);
  dist[sourceId] = 0;

  function neighbors(id) {
    return edges
      .filter((e) => e.from === id || e.to === id)
      .map((e) => ({ other: e.from === id ? e.to : e.from, weight: e.weight, edge: e }));
  }

  const snap = (note, currentEdge, relaxing) => ({
    dist: { ...dist },
    prev: { ...prev },          // live predecessor map -> the Via column
    visited: [...visited],
    frontier: [...frontier],
    currentEdge,
    relaxing: !!relaxing,
    note,
  });

  yield snap(`Start at node ${sourceId} — distance 0, every other node is unknown (∞).`, null);

  while (visited.size < nodes.length) {
    // pick the unvisited node with the smallest known distance
    let best = null;
    for (const id of nodes) {
      if (visited.has(id)) continue;
      if (dist[id] == null) continue;
      if (best == null || dist[id] < dist[best]) best = id;
    }
    if (best == null) break; // remaining nodes unreachable

    visited.add(best);
    frontier.delete(best);

    if (best === targetId) {
      yield {
        ...snap(
          `Reached node ${best} — it is now permanently settled with distance ${dist[best]}. Since it is the target, we can stop: Dijkstra guarantees this is the shortest distance.`,
          null
        ),
        settledLog: [{ city: best, detail: `target reached — distance ${dist[best]} is final` }],
      };
      // path reconstruction
      const path = [];
      let cur = best;
      while (cur != null) { path.unshift(cur); cur = prev[cur]; }
      yield { ...snap(`Shortest path: ${path.join(' → ')} (total ${dist[best]}).`, null), path };
      return;
    }

    yield {
      ...snap(
        `Settle node ${best} (smallest tentative distance = ${dist[best]}). Its distance is now final.`,
        null
      ),
      settledLog: [{ city: best, detail: `settled at distance ${dist[best]}` }],
    };

    for (const { other, weight, edge } of neighbors(best)) {
      if (visited.has(other)) continue;
      const candidate = dist[best] + weight;
      const improved = dist[other] == null || candidate < dist[other];
      const oldDist = dist[other];
      frontier.add(other);
      if (improved) {
        dist[other] = candidate;
        prev[other] = best;         // applied BEFORE the yield: the frame
      }                             // shows the new distance AND its new via
      yield snap(
        improved
          ? `Relax edge ${best}–${other}: ${dist[best]} + ${weight} = ${candidate} is better than ${oldDist ?? '∞'} → distance is now ${candidate} via ${best}.`
          : `Relax edge ${best}–${other}: ${dist[best]} + ${weight} = ${candidate} is NOT better than ${dist[other]} → keep ${dist[other]}.`,
        { from: best, to: other },
        improved
      );
    }
  }

  if (targetId != null && dist[targetId] == null) {
    yield snap(`Node ${targetId} is unreachable from ${sourceId}.`, null);
  } else {
    const path = [];
    let cur = targetId;
    while (cur != null) { path.unshift(cur); cur = prev[cur]; }
    yield { ...snap(`All nodes settled. Shortest path to ${targetId}: ${path.join(' → ')} (total ${dist[targetId]}).`, null), path };
  }
}

// ---------- stack / queue frames (rewritten for the new UI) ----------
export function* stackFrames2(ops) {
  const stack = [];
  for (const op of ops) {
    if (op.type === 'push') {
      stack.push(op.value);
      yield { stack: [...stack], note: `push(${op.value}) — lands on top. Size: ${stack.length}.` };
    } else if (op.type === 'pop') {
      if (stack.length === 0) {
        yield { stack: [], note: 'pop() on an empty stack — underflow! (Java: EmptyStackException)' };
        return;
      }
      const v = stack.pop();
      yield { stack: [...stack], note: `pop() returns ${v} — only the TOP element can leave. Size: ${stack.length}.` };
    }
  }
  yield { stack: [...stack], note: 'Done. Last in, first out — the bottom element has waited the longest.' };
}

export function* queueFrames2(ops) {
  const queue = [];
  for (const op of ops) {
    if (op.type === 'offer') {
      queue.push(op.value);
      yield { queue: [...queue], note: `offer(${op.value}) — joins at the BACK. Size: ${queue.length}.` };
    } else if (op.type === 'poll') {
      if (queue.length === 0) {
        yield { queue: [], note: 'poll() on an empty queue — nothing to remove (Java returns null).' };
        return;
      }
      const v = queue.shift();
      yield { queue: [...queue], note: `poll() returns ${v} — leaves from the FRONT. Size: ${queue.length}.` };
    }
  }
  yield { queue: [...queue], note: 'Done. First in, first out — arrival order is service order.' };
}

// ---------- BST + recursion ----------
export function* bstFrames(values) {
  const tree = { id: null, left: null, right: null, value: null };
  const seenNodes = [];

  function* insert(node, value, path) {
    if (node.value == null) {
      node.value = value;
      node.id = seenNodes.length;
      seenNodes.push({ ...node });
      yield { tree: deepCopy(tree), highlight: [node.id], note: `Insert ${value} — empty spot found at this position. New node becomes a leaf.` };
      return;
    }
    yield { tree: deepCopy(tree), highlight: [node.id], note: `Inserting ${value}: compare with ${node.value} — go ${value < node.value ? 'LEFT (smaller)' : 'RIGHT (larger)'}.` };
    if (value < node.value) {
      node.left = node.left || { id: null, left: null, right: null, value: null };
      yield* insert(node.left, value, path);
    } else {
      node.right = node.right || { id: null, left: null, right: null, value: null };
      yield* insert(node.right, value, path);
    }
  }

  for (const v of values) {
    yield* insert(tree, v, []);
  }
  yield { tree: deepCopy(tree), highlight: [], note: 'Tree complete. Left subtree < node < right subtree, at every node.' };
  return tree;

  function deepCopy(n) {
    if (!n || n.value == null) return null;
    return { id: n.id, value: n.value, left: deepCopy(n.left), right: deepCopy(n.right) };
  }
}

export function* traversalFrames(tree, order) {
  const steps = [];
  function walk(node, depth) {
    if (!node) return;
    if (order === 'pre') steps.push({ id: node.id, value: node.value, depth, phase: 'visit' });
    walk(node.left, depth + 1);
    if (order === 'in') steps.push({ id: node.id, value: node.value, depth, phase: 'visit' });
    walk(node.right, depth + 1);
    if (order === 'post') steps.push({ id: node.id, value: node.value, depth, phase: 'visit' });
  }
  walk(tree, 0);
  const visited = [];
  for (const s of steps) {
    visited.push(s.value);
    yield {
      tree,
      highlight: [s.id],
      visited: [...visited],
      note: `${order === 'in' ? 'In' : order === 'pre' ? 'Pre' : 'Post'}-order visits ${s.value} (depth ${s.depth}) — sequence so far: ${visited.join(', ')}.`,
    };
  }
  const name = order === 'in' ? 'in-order (left, node, right)' : order === 'pre' ? 'pre-order (node, left, right)' : 'post-order (left, right, node)';
  yield { tree, highlight: [], visited, note: `Complete ${name}: ${visited.join(', ')}.` };
}

export function* recursionFrames(n) {
  // factorial: the classic call-stack visualization
  const frames = [];
  function emit(note, phase) {
    return { stack: [...frames], note, phase };
  }
  yield* rec(n);
  function* rec(k) {
    frames.push(k);
    yield emit(`factorial(${k}) called — frame pushed. Call stack: ${frames.join(' → ')}.`, 'call');
    let result;
    if (k <= 1) {
      result = 1;
      yield emit(`Base case reached: factorial(1) returns 1. No further calls.`, 'base');
    } else {
      const sub = yield* rec(k - 1);
      result = k * sub;
      yield emit(`factorial(${k}) resumes: ${k} × ${sub} = ${result}.`, 'resume');
    }
    frames.pop();
    yield emit(`factorial(${k}) returns ${result} — frame popped. Stack: ${frames.length ? frames.join(' → ') : '(empty)'}.`, 'return');
    return result;
  }
  yield emit('Recursion complete — every call resolved, stack empty.', 'done');
}

// ---------- heap sort ----------
export function* heapSortFrames(a) {
  const arr = [...a];
  const n = arr.length;
  const stats = { comparisons: 0, swaps: 0 };
  const sorted = [];

  function* sift(start, end) {
    let root = start;
    while (root * 2 + 1 <= end) {
      const child = root * 2 + 1;
      let swapI = root;
      stats.comparisons++;
      if (arr[swapI] < arr[child]) swapI = child;
      if (child + 1 <= end) {
        stats.comparisons++;
        if (arr[swapI] < arr[child + 1]) swapI = child + 1;
      }
      if (swapI === root) return;
      [arr[root], arr[swapI]] = [arr[swapI], arr[root]];
      stats.swaps++;
      yield { array: [...arr], indices: { j: root, k: swapI },
              note: `Sift down: swap parent ${arr[swapI]} with larger child`, stats: { ...stats } };
      root = swapI;
    }
  }

  // build max-heap: sift from last parent down to 0
  for (let start = Math.floor((n - 2) / 2); start >= 0; start--) {
    yield { array: [...arr], indices: { j: start },
            note: `Build heap: sift node at index ${start} down`, stats: { ...stats } };
    yield* sift(start, n - 1);
  }
  yield { array: [...arr], indices: {},
          note: `Max-heap built — the largest value sits at the root`, stats: { ...stats } };

  // repeatedly take the root (max) to the end
  for (let end = n - 1; end > 0; end--) {
    [arr[0], arr[end]] = [arr[end], arr[0]];
    stats.swaps++;
    sorted.push(end);
    yield { array: [...arr], indices: { j: 0, k: end }, sorted: [...sorted],
            note: `Move max ${arr[end]} to its final position ${end}`, stats: { ...stats } };
    yield* sift(0, end - 1);
  }
  sorted.push(0);
  yield { array: [...arr], indices: {}, sorted: [...sorted], note: 'Sorted!', stats: { ...stats } };
}

// ---------- shell sort ----------
export function* shellSortFrames(a) {
  const arr = [...a];
  const n = arr.length;
  const stats = { comparisons: 0, swaps: 0 };
  const sorted = [];

  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    yield { array: [...arr], indices: {},
            note: `Gap = ${gap}: insertion-sort elements ${gap} apart`, stats: { ...stats } };
    for (let i = gap; i < n; i++) {
      const key = arr[i];
      let j = i;
      while (j >= gap && arr[j - gap] > key) {
        stats.comparisons++;
        arr[j] = arr[j - gap];
        stats.swaps++;
        yield { array: [...arr], indices: { j: j, k: j - gap },
                note: `Shift ${arr[j - gap]} right by gap ${gap}`, stats: { ...stats } };
        j -= gap;
      }
      // the ENDING comparison that stopped the shift chain
      if (j >= gap) stats.comparisons++;
      arr[j] = key;
      yield { array: [...arr], indices: { j: j },
              note: `Place ${key} at position ${j}`, stats: { ...stats } };
    }
  }
  sorted.push(...arr.map((_, i) => i));
  yield { array: [...arr], indices: {}, sorted, note: 'Sorted!', stats: { ...stats } };
}

// ---------- A* (same graph model as Dijkstra) ----------
// Heuristic: straight-line lower bound = 0 (grid-free graphs have no
// admissible geometric heuristic without coordinates) — so A* here
// demonstrates the OPEN-set mechanics; with h=0 it matches Dijkstra.
// When the graph supplies coordinates, we use Manhattan distance.
export function* astarFrames(graph, sourceId, targetId) {
  const nodes = graph.nodes;
  const edges = graph.edges;
  const pos = graph.pos || {};

  // ---- admissible heuristic ----
  // h(n) must never EXCEED the true remaining cost, or A* can settle nodes
  // non-optimally. Straight-line distance is a lower bound on path length;
  // scaling it by the SMALLEST weight-per-unit-length ratio over all edges
  // keeps it a lower bound on cost too:
  //   true cost >= (min ratio) x (path length) >= (min ratio) x (straight line)
  // Without positions, h falls back to 0 (Dijkstra behaviour — always safe).
  let minRatio = 0;
  if (pos[sourceId] && pos[targetId]) {
    minRatio = Infinity;
    for (const e of edges) {
      const a = pos[e.from];
      const b = pos[e.to];
      if (a && b) {
        const len = Math.hypot(a.x - b.x, a.y - b.y);
        if (len > 0) minRatio = Math.min(minRatio, e.weight / len);
      }
    }
    if (!isFinite(minRatio)) minRatio = 0;
  }

  const h = (id) => {
    const p = pos[id];
    const t = pos[targetId];
    if (!p || !t || minRatio === 0) return 0;
    return minRatio * Math.hypot(p.x - t.x, p.y - t.y);
  };

  const g = {};          // cost so far
  const f = {};          // g + heuristic
  const prev = {};
  const open = new Set([sourceId]);
  const closed = new Set();
  g[sourceId] = 0;
  f[sourceId] = h(sourceId);

  const snap = (note, currentEdge) => ({
    f: { ...f },
    dist: { ...g },           // reuse the graph renderer's dist labels
    prev: { ...prev },          // live predecessor map -> the Via column
    visited: [...closed],
    frontier: [...open],
    currentEdge,
    relaxing: false,
    note,
  });

  yield snap(`Start at ${sourceId}. A* keeps a priority OPEN set ordered by f = g + h (cost so far + heuristic estimate to ${targetId}).`, null);

  while (open.size > 0) {
    // pick the open node with the smallest f
    let best = null;
    for (const id of open) {
      if (best == null || f[id] < f[best]) best = id;
    }

    if (best === targetId) {
      const path = [];
      let cur = best;
      while (cur != null) { path.unshift(cur); cur = prev[cur]; }
      yield { ...snap(`Reached the target ${best} — it had the smallest f, which A* guarantees is optimal. Path: ${path.join(' → ')} (cost ${g[best]}).`, null), path };
      return;
    }

    open.delete(best);
    closed.add(best);
    yield {
      ...snap(`Expand node ${best} (smallest f = ${(f[best] ?? 0).toFixed(1)}): g=${g[best]}, h=${h(best).toFixed(1)}. Move it to CLOSED.`, null),
      settledLog: [{ city: best, detail: `expanded — g=${g[best]}, h=${h(best).toFixed(1)}` }],
    };

    for (const e of edges) {
      let other = null;
      if (e.from === best) other = e.to;
      else if (e.to === best) other = e.from;
      if (other == null || closed.has(other)) continue;
      const candidate = g[best] + e.weight;
      const improved = g[other] == null || candidate < g[other];
      yield snap(
        improved
          ? `Edge ${best}–${other}: g ${g[best]} + ${e.weight} = ${candidate}${g[other] != null ? ' beats ' + g[other] : ' is the first cost'} → update, f = ${(candidate + h(other)).toFixed(1)}.`
          : `Edge ${best}–${other}: ${candidate} is no better than g=${g[other]} → skip.`,
        { from: best, to: other }
      );
      if (improved) {
        g[other] = candidate;
        f[other] = candidate + h(other);
        prev[other] = best;
        open.add(other);
      }
    }
  }

  yield snap(`${targetId} is unreachable from ${sourceId}.`, null);
}

// ---------- hash table with chaining ----------
export function* hashFrames(ops, tableSize) {
  const buckets = Array.from({ length: tableSize }, () => []);
  const hash = (key) => key % tableSize;

  for (const op of ops) {
    if (op.type === 'put') {
      const b = hash(op.key);
      const existing = buckets[b].find((e) => e.key === op.key);
      if (existing) {
        existing.value = op.value;
        yield { buckets: buckets.map((x) => [...x]), hashCol: b, keyCol: op.key,
                note: `put(${op.key}, ${op.value}): hash ${op.key} % ${tableSize} = bucket ${b} — key EXISTS there, value updated.` };
      } else {
        buckets[b].push({ key: op.key, value: op.value });
        yield { buckets: buckets.map((x) => [...x]), hashCol: b, keyCol: op.key,
                note: `put(${op.key}, ${op.value}): hash ${op.key} % ${tableSize} = bucket ${b} — appended to its chain.` };
      }
    } else if (op.type === 'get') {
      const b = hash(op.key);
      const hit = buckets[b].find((e) => e.key === op.key);
      yield { buckets: buckets.map((x) => [...x]), hashCol: b, keyCol: op.key,
              note: `get(${op.key}): hash to bucket ${b}, walk the chain — ${hit ? 'FOUND, value ' + hit.value : 'not present'}.` };
    } else if (op.type === 'remove') {
      const b = hash(op.key);
      const idx = buckets[b].findIndex((e) => e.key === op.key);
      if (idx >= 0) buckets[b].splice(idx, 1);
      yield { buckets: buckets.map((x) => [...x]), hashCol: b, keyCol: op.key,
              note: `remove(${op.key}): bucket ${b} — ${idx >= 0 ? 'entry removed from the chain' : 'nothing to remove'}.` };
    }
  }
  yield { buckets: buckets.map((x) => [...x]), hashCol: null,
          note: `Done. Load factor: ${buckets.reduce((n, b) => n + b.length, 0)} entries / ${tableSize} buckets.` };
}

// ---------- LRU cache ----------
export function* lruFrames(ops, capacity) {
  // entries: array of {key, value} — index 0 = MOST recently used
  const entries = [];

  const snap = (note, hit) => ({
    entries: entries.map((e) => ({ ...e })),
    capacity, hit,
    note,
  });

  for (const op of ops) {
    const i = entries.findIndex((e) => e.key === op.key);
    if (op.type === 'get') {
      if (i >= 0) {
        const e = entries.splice(i, 1)[0];
        entries.unshift(e);
        yield snap(`get(${op.key}): HIT — value ${e.value}. Moved to the front (most recently used).`, true);
      } else {
        yield snap(`get(${op.key}): MISS — not in the cache.`, false);
      }
    } else if (op.type === 'put') {
      if (i >= 0) {
        entries.splice(i, 1);
        entries.unshift({ key: op.key, value: op.value });
        yield snap(`put(${op.key}, ${op.value}): key present — refreshed and moved to the front.`, null);
      } else {
        if (entries.length >= capacity) {
          const evicted = entries.pop();
          entries.unshift({ key: op.key, value: op.value });
          yield snap(`put(${op.key}, ${op.value}): cache FULL — evicted the least recently used entry (${evicted.key}), new entry at the front.`, null);
        } else {
          entries.unshift({ key: op.key, value: op.value });
          yield snap(`put(${op.key}, ${op.value}): inserted at the front (${entries.length}/${capacity}).`, null);
        }
      }
    }
  }
  yield snap('Done. Front = most recently used, back = next to be evicted.', null);
}

// ---------- BFS / DFS (weights ignored; dist = number of roads) ----------
function* traverse(graph, source, target, useStack) {
  const prev = {}, dist = { [source]: 0 }, visited = new Set();
  const list = [source];
  const label = useStack ? 'stack' : 'queue';
  const snap = (note, currentEdge = null) => ({
    dist: { ...dist }, prev: { ...prev }, visited: [...visited],
    frontier: list.filter((n) => !visited.has(n)), currentEdge, relaxing: false,
    note: `${note}  ·  ${label}: [${list.join(', ')}]`,
  });
  yield snap(`Start at ${source}`);
  while (list.length) {
    const node = useStack ? list.pop() : list.shift();
    if (visited.has(node)) continue;
    visited.add(node);
    yield { ...snap(`Visit ${node}`), settledLog: [{ city: node, detail: `visited after ${dist[node]} road(s)` }] };
    if (node === target) {
      const path = [];
      for (let c = node; c != null; c = prev[c]) path.unshift(c);
      yield { ...snap(`Found ${target}: ${path.join(' → ')}`), path };
      return;
    }
    const next = graph.edges
      .filter((e) => e.from === node || e.to === node)
      .map((e) => (e.from === node ? e.to : e.from))
      .filter((n) => !visited.has(n));
    if (useStack) next.reverse(); // so the first road is explored first
    for (const n of next) {
      // BFS keeps the first discovery; DFS lets the latest one win
      if (!useStack && n in dist) continue;
      dist[n] = dist[node] + 1;
      prev[n] = node;
      list.push(n);
      yield snap(`Discover ${n} from ${node}`, { from: node, to: n });
    }
  }
  yield snap(`${target} is unreachable`);
}
export const bfsFrames = (g, s, t) => traverse(g, s, t, false);
export const dfsFrames = (g, s, t) => traverse(g, s, t, true);
