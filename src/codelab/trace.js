// [start of the frame note, unique snippet of the Java line it corresponds to]
const RULES = {
  dijkstra: [['Start', 'dist[source] = 0'], ['Settle', 'settled[best] = true'], ['Reached', 'settled[best] = true'],
    [/is better/, 'dist[to] = candidate'], [/NOT better/, 'if (candidate < dist[to])'], ['Shortest', 'return dist']],
  astar: [['Start', 'open.add(source)'], ['Expand', 'open.poll()'], [/update/, 'g[r.to] = cost'],
    [/skip/, 'cost < g[r.to]'], ['Reached', 'best == target']],
  bfs: [['Start', 'q.offer(source)'], ['Visit', 'q.poll()'], ['Discover', 'q.offer(next)']],
  dfs: [['Visit', 'seen[city] = true'], ['Discover', 'dfs(next)']],
  selection: [['Is ', 'if (a[j] < a[min])'], ['Swapped', 'int hold = a[i]']],
  insertion: [['Take', 'int key = a[i]'], [/shift/, 'a[j + 1] = a[j];'], [/settles/, 'a[j + 1] = key']],
  shell: [['Gap', 'gap /= 2'], ['Shift', 'a[j] = a[j - gap]'], ['Place', 'a[j] = key']],
  merge: [['Split', 'int mid'], ['Merge', 'a[k++] = (left'], ['Copy', 'while (i < left.length)  a']],
  quick: [['Pivot =', 'int pivot'], ['Is ', 'if (a[j] < pivot)'], [/swap into/, 'a[i] = a[j]'], [/lands/, 'pivot to position']],
  heap: [['Sift', 'a[root] = a[big]'], ['Build', 'sift(a, s,'], ['Max-heap', 'for (int end'], ['Move', 'max to the end']],
};

export function traceLine(algo, code, note = '') {
  const rule = RULES[algo]?.find(([m]) => (typeof m === 'string' ? note.startsWith(m) : m.test(note)));
  if (!rule) return undefined;
  const i = code.split('\n').findIndex((line) => line.includes(rule[1]));
  return i < 0 ? undefined : i + 1;
}
