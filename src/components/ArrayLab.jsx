import React, { useCallback, useEffect, useRef, useState } from 'react';
import './SortingLab.css';
import {
  bubbleSortFrames, selectionSortFrames, insertionSortFrames,
  mergeSortFrames, quickSortFrames, heapSortFrames, shellSortFrames,
  linearSearchFrames, binarySearchFrames,
} from '../codelab/algorithms.js';
import SortDiagram from '../codelab/SortDiagram.jsx';
import { usePlayer, stepsPerSecond } from '../codelab/usePlayer.js';
import { traceLine } from '../codelab/trace.js';
import Transport from '../codelab/Transport.jsx';
import AlgorithmGuide from './AlgorithmGuide.jsx';
import JavaTracePanel from './JavaTracePanel.jsx';

const SORTS = [
  { id: 'bubble', name: 'Bubble Sort', gen: bubbleSortFrames,
    blurb: 'Repeatedly compare neighbours and swap the wrong order — the largest value "bubbles" to the end each pass.',
    best: 'O(n²)', worst: 'O(n²)' },
  { id: 'selection', name: 'Selection Sort', gen: selectionSortFrames,
    blurb: 'Scan for the smallest remaining value, swap it into place. Few swaps, always n² comparisons.',
    best: 'O(n²)', worst: 'O(n²)' },
  { id: 'insertion', name: 'Insertion Sort', gen: insertionSortFrames,
    blurb: 'Grow a sorted left portion; insert each new element where it belongs. Excellent on nearly-sorted data.',
    best: 'O(n)', worst: 'O(n²)' },
  { id: 'shell', name: 'Shell Sort', gen: shellSortFrames,
    blurb: 'Insertion sort with a shrinking gap: sort elements far apart first, finish with gap 1. Big inputs move early.',
    best: 'O(n log n)', worst: 'O(n²)' },
  { id: 'merge', name: 'Merge Sort', gen: mergeSortFrames,
    blurb: 'Split in half recursively, merge sorted halves back together. Predictable and stable.',
    best: 'O(n log n)', worst: 'O(n log n)' },
  { id: 'quick', name: 'Quick Sort', gen: quickSortFrames,
    blurb: 'Pick a pivot, partition smaller/larger around it, recurse on each side. Fast in practice.',
    best: 'O(n log n)', worst: 'O(n²)' },
  { id: 'heap', name: 'Heap Sort', gen: heapSortFrames,
    blurb: 'Build a max-heap, then repeatedly swap the root (the max) to the end and re-sift. O(n log n) guaranteed.',
    best: 'O(n log n)', worst: 'O(n log n)' },
];

const SEARCHES = [
  { id: 'linear', name: 'Linear Search', gen: linearSearchFrames,
    blurb: 'Check every element from the start until the target appears. Works on any array.' },
  { id: 'binary', name: 'Binary Search', gen: binarySearchFrames,
    blurb: 'Requires a SORTED array: halve the search range each step by checking the middle.' },
];

function randomArray(n) {
  return Array.from({ length: n }, () => Math.floor(Math.random() * 95) + 5);
}

// Java sources for the step-synced trace panel — line numbers MUST match
// the javaLine values emitted by the generators in codelab/algorithms.js
const TRACE_SOURCES = {
  bubble: `boolean swapped;                       // early-exit flag
for (int pass = 1; pass < a.length; pass++) {
    swapped = false;
    for (int i = 0; i < a.length - pass; i++) {
        if (a[i] > a[i + 1]) {
            int hold = a[i];        // three-line swap
            a[i] = a[i + 1];
            a[i + 1] = hold;
            swapped = true;
        }
    }
    if (!swapped) break;            // pass with no swaps: sorted
}`,
  linear: `for (int i = 0; i < a.length; i++) {
    if (a[i] == key)
        return i;
}
return -1;`,
  binary: `int low = 0, high = a.length - 1;
while (low <= high) {
    int mid = (low + high) / 2;
    if (key == a[mid]) return mid;
    else if (key < a[mid]) high = mid - 1;
    else low = mid + 1;
}
return -1;`,
};

// per-algorithm explanation + Java skeleton for the guide section
const GUIDES = {
  bubble: {
    explain: [
      'Bubble sort sweeps the array comparing NEIGHBOURS: an out-of-order pair swaps, an in-order pair stays. Each full pass carries the largest remaining value to its final slot at the end — watch the sorted region grow from the right. Small values drift left only one place per pass, which is why bubble sort is slow on big arrays.',
      'Best O(n) on already-sorted input (with the early-exit optimisation), worst O(n²). It is taught first because the idea fits in one sentence — not because anyone uses it at scale.',
    ],
    code: `boolean swapped;                       // early-exit flag
for (int pass = 1; pass < a.length; pass++) {
    swapped = false;
    for (int i = 0; i < a.length - pass; i++) {
        if (a[i] > a[i + 1]) {
            int hold = a[i];        // three-line swap
            a[i] = a[i + 1];
            a[i + 1] = hold;
            swapped = true;
        }
    }
    if (!swapped) break;            // pass with no swaps: sorted
}`,
  },
  selection: {
    explain: [
      'Selection sort scans the UNSORTED region for its smallest value, then swaps that value into position — one swap per pass, however many comparisons it took. The sorted region grows from the left. Always O(n²) comparisons, but at most n−1 swaps — the sort to pick when writes are expensive.',
    ],
    code: `for (int i = 0; i < a.length - 1; i++) {
    int min = i;
    for (int j = i + 1; j < a.length; j++) {
        if (a[j] < a[min]) min = j;   // remember the smallest
    }
    int hold = a[i];                   // ONE swap per pass
    a[i] = a[min];
    a[min] = hold;
}`,
  },
  insertion: {
    explain: [
      'Insertion sort treats the left portion as sorted and INSERTS each new element where it belongs, shifting larger values right to make room — exactly how you sort a hand of playing cards. O(n²) worst case, but O(n) on nearly-sorted data, which makes it the practical choice for small or almost-ordered arrays (it is what a good quick sort falls back to for tiny partitions).',
    ],
    code: `for (int i = 1; i < a.length; i++) {
    int key = a[i];                  // the value to place
    int j = i - 1;
    while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];             // shift right
        j--;
    }
    a[j + 1] = key;                  // slot it in
}`,
  },
  shell: {
    explain: [
      'Shell sort is insertion sort with a shrinking GAP: first insertion-sort elements that are far apart (so big values travel long distances cheaply), then halve the gap and repeat, finishing with gap 1 — plain insertion sort, but on data that is already nearly sorted, where insertion sort is excellent.',
    ],
    code: `for (int gap = a.length / 2; gap > 0; gap /= 2) {
    for (int i = gap; i < a.length; i++) {
        int key = a[i];
        int j = i;
        while (j >= gap && a[j - gap] > key) {
            a[j] = a[j - gap];       // long-distance shift
            j -= gap;
        }
        a[j] = key;
    }
}`,
  },
  merge: {
    explain: [
      'Merge sort splits the array in half recursively until pieces are trivially sorted (length ≤ 1), then MERGES sorted halves back together by repeatedly taking the smaller front element. Every level processes all n elements; there are log₂ n levels — O(n log n) always, with no worst case. The price: merging needs a temporary array (not in-place).',
    ],
    code: `import java.util.Arrays;

static void mergeSort(int[] a, int lo, int hi) {
    if (lo >= hi) return;
    int mid = (lo + hi) / 2;
    mergeSort(a, lo, mid);           // sort left half
    mergeSort(a, mid + 1, hi);       // sort right half

    // merge: take the smaller front each time
    int[] left = Arrays.copyOfRange(a, lo, mid + 1);
    int[] right = Arrays.copyOfRange(a, mid + 1, hi + 1);
    int i = 0, j = 0, k = lo;
    while (i < left.length && j < right.length)
        a[k++] = (left[i] <= right[j]) ? left[i++] : right[j++];
    while (i < left.length)  a[k++] = left[i++];
    while (j < right.length) a[k++] = right[j++];
}`,
  },
  quick: {
    explain: [
      'Quick sort picks a PIVOT (here: the last element), partitions the array so smaller values sit left and larger right, drops the pivot into its final position, and recurses on both sides. Average O(n log n) with tiny constants — the practical favourite. Worst case O(n²) when pivots are consistently extreme (e.g. sorted input with this pivot rule).',
    ],
    code: `static void quickSort(int[] a, int lo, int hi) {
    if (lo >= hi) return;
    int pivot = a[hi];               // last element as pivot
    int i = lo;
    for (int j = lo; j < hi; j++) {
        if (a[j] < pivot) {
            int t = a[i]; a[i] = a[j]; a[j] = t;
            i++;                     // grow the small side
        }
    }
    int t = a[i]; a[i] = a[hi]; a[hi] = t;  // pivot to position i
    quickSort(a, lo, i - 1);
    quickSort(a, i + 1, hi);
}`,
  },
  heap: {
    explain: [
      'Heap sort turns the array into a MAX-HEAP — a binary tree squashed into the array where every parent ≥ its children — then repeatedly swaps the root (the maximum) to the end and re-sifts. Build is O(n); each of the n extractions sifts in O(log n): O(n log n) guaranteed, in place, with no recursion. The trade: it is not stable and swaps jump around the array (watch it — it looks very different from insertion-style sorts).',
    ],
    code: `// sift the subtree at root down to heap order
static void sift(int[] a, int root, int end) {
    while (root * 2 + 1 <= end) {
        int child = root * 2 + 1;
        int big = child;
        if (child + 1 <= end && a[child + 1] > a[child])
            big = child + 1;         // the larger child
        if (a[root] >= a[big]) return;
        int t = a[root]; a[root] = a[big]; a[big] = t;
        root = big;
    }
}

static void heapSort(int[] a) {
    for (int s = (a.length - 2) / 2; s >= 0; s--)
        sift(a, s, a.length - 1);    // build the heap
    for (int end = a.length - 1; end > 0; end--) {
        int t = a[0]; a[0] = a[end]; a[end] = t;  // max to the end
        sift(a, 0, end - 1);
    }
}`,
  },
  linear: {
    explain: [
      'Linear search checks every element from index 0 until it finds the key or runs off the end. No preconditions at all — works on any array, sorted or not. O(n) worst case, but the constant is tiny and for small arrays it beats anything fancier.',
    ],
    code: `static int linearSearch(int[] a, int key) {
    for (int i = 0; i < a.length; i++) {
        if (a[i] == key)
            return i;          // found at index i
    }
    return -1;                 // not found (the convention)
}`,
  },
  binary: {
    explain: [
      'Binary search requires a SORTED array, and exploits that order: compare the middle element — a match ends the search; too small means the key must be in the right half; too large means the left half. Each comparison halves the remaining range: O(log n). A 1000-element array needs at most ~10 comparisons. On UNSORTED data the halving discards the half that may contain the key and silently fails.',
    ],
    code: `static int binarySearch(int[] a, int key) {   // a must be SORTED
    int low = 0, high = a.length - 1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (key == a[mid])     return mid;   // found
        else if (key < a[mid]) high = mid - 1;  // left half
        else                   low = mid + 1;   // right half
    }
    return -1;                                // not found
}`,
  },
};

/**
 * Generic frame-player for array-based visualizations.
 * mode: 'sort' | 'search'
 */
export default function ArrayLab({ mode }) {
  const defs = mode === 'sort' ? SORTS : SEARCHES;
  const [algoId, setAlgoId] = useState(defs[0].id);
  const algo = defs.find((d) => d.id === algoId) || defs[0];

  const [size, setSize] = useState(mode === 'sort' ? 14 : 12);
  const [speed, setSpeed] = useState(6);
  const [data, setData] = useState(() => randomArray(mode === 'sort' ? 14 : 12));
  const [target, setTarget] = useState(() => 42);
  const [frame, setFrame] = useState(null);        // current frame (rendered)
  const framesRef = useRef([]);

  const algoKey = `${mode}-${algoId}`;
  const [custom, setCustom] = useState('');

  function useValues(values) {
    stop();
    framesRef.current = [];
    setFrame(null);
    setStepIdx(0);
    const next = mode === 'search' && algoId === 'binary' ? [...values].sort((x, y) => x - y) : values;
    setData(next);
    if (mode === 'search') setTarget(next[next.length >> 1]);
  }

  function applyCustom() {
    const values = custom.split(/[\s,]+/).filter(Boolean).map(Number)
      .filter((v) => Number.isInteger(v) && v > 0 && v <= 999).slice(0, 120);
    if (values.length >= 2) useValues(values);
  }

  const PRESETS = {
    Random: () => randomArray(size),
    Sorted: () => randomArray(size).sort((x, y) => x - y),
    Reversed: () => randomArray(size).sort((x, y) => y - x),
    'Many duplicates': () => randomArray(size).map((v) => 20 * Math.ceil(v / 33)),
  };

  const rebuildData = useCallback((n) => {
    const d = mode === 'search'
      ? randomSorted(n)
      : randomArray(n);
    setData(d);
    return d;
  }, [mode]);

  function randomSorted(n) {
    const a = randomArray(n).sort((x, y) => x - y);
    setTarget(a[Math.floor(Math.random() * a.length)]);
    return a;
  }

  function buildFrames() {
    const gen = mode === 'search' && algoId === 'binary'
      ? binarySearchFrames([...data].sort((a, b) => a - b), target)
      : mode === 'search'
        ? linearSearchFrames(data, target)
        : algo.gen(data);
    let frames = Array.from(gen);
    // frame decimation for large arrays: cap the total so playback never
    // requires tens of thousands of React updates. Swap/lock frames are kept
    // preferentially; plain comparison frames are strided.
    if (frames.length > 1200) {
      const stride = Math.ceil(frames.length / 1200);
      const out = [];
      for (let i = 0; i < frames.length; i++) {
        const f = frames[i];
        const important = f.swapped || f.note?.startsWith('Position')
          || f.note?.startsWith('Settle') || f.note === 'Sorted!' || i === frames.length - 1;
        if (important || i % stride === 0) out.push(f);
      }
      frames = out;
    }
    return frames;
  }

  const render = useCallback(() => {
    // rendering reads React state (frame); rAF keeps calling this so bar
    // CSS transitions animate smoothly between frame changes
  }, []);

  const { playing, stepIdx, setStepIdx, play, step, stepBack, stop, reset } = usePlayer({
    framesRef, render, getSpeed: () => speed,
  });

  // keep frame synced to stepIdx
  useEffect(() => {
    const frames = framesRef.current;
    if (frames.length > 0 && stepIdx < frames.length) {
      setFrame(frames[stepIdx]);
    }
  }, [stepIdx]);

  const ensureFrames = useCallback(() => {
    if (framesRef.current.length === 0) {
      framesRef.current = buildFrames();
      setFrame(framesRef.current[0]);
      setStepIdx(0);
    }
  }, [buildFrames]);

  function handlePlay() {
    ensureFrames();
    play();
  }

  function handleStep() {
    stop();
    ensureFrames();
    step();
  }

  function handleBack() {
    stop();
    ensureFrames();
    stepBack();
  }

  function fullReset() {
    stop();
    framesRef.current = [];
    setFrame(null);
    setStepIdx(0);
    rebuildData(size);
  }

  // regenerate data when size or algorithm changes
  useEffect(() => {
    stop();
    framesRef.current = [];
    setFrame(null);
    setStepIdx(0);
    if (mode === 'search') setData(randomSorted(size));
    else setData(randomArray(size));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size, mode]);

  // switching algorithm keeps the same input, so runs can be compared
  useEffect(() => {
    useValues(data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [algoKey]);

  const arr = frame ? frame.array : data;

  return (
    <div className="array-lab">
      <div className="algo-tabs" role="tablist" aria-label="Algorithm">
        {defs.map((d) => (
          <button
            key={d.id}
            role="tab"
            aria-selected={d.id === algoId}
            className={`algo-tab${d.id === algoId ? ' active' : ''}`}
            onClick={() => { stop(); setAlgoId(d.id); }}
          >
            {d.name}
          </button>
        ))}
      </div>
      <p className="algo-blurb">
        {algo.blurb}
        {mode === 'sort' && <> Time complexity: best {algo.best}, worst {algo.worst}.</>}
        {mode === 'search' && algoId === 'binary' && <strong> The array must be sorted first.</strong>}
      </p>

      <div className="lab-controls card">
        <label className="lab-control">
          <span className="lab-label">Items: {data.length}</span>
          <input
            type="range" min={5} max={120} value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            disabled={playing}
            aria-label="Number of items"
          />
        </label>
        <label className="lab-control">
          <span className="lab-label">Speed: {speed === 1 ? 'slow-mo' : speed}</span>
          <input
            type="range" min={1} max={20} value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            aria-label="Playback speed"
          />
        </label>
        {mode === 'search' && (
          <label className="lab-control target-control">
            <span className="lab-label">Target</span>
            <input
              type="number" min={0} max={99} value={target}
              onChange={(e) => {
                setTarget(Number(e.target.value));
                // cached frames encode the OLD target — invalidate them so the
                // next Play/Step rebuilds against the new one
                stop();
                framesRef.current = [];
                setFrame(null);
                setStepIdx(0);
              }}
              disabled={playing}
              aria-label="Search target value"
            />
          </label>
        )}
        <div className="lab-buttons">
          {playing
            ? <button className="btn btn-primary" onClick={stop}>Pause</button>
            : <button className="btn btn-primary" onClick={handlePlay}>Play</button>}
          <button className="btn btn-ghost" onClick={handleBack} disabled={stepIdx === 0}>← Back</button>
          <button className="btn btn-ghost" onClick={handleStep}>Step →</button>
          <button className="btn btn-ghost" onClick={fullReset}>Reset</button>
        </div>
      </div>

      <div className="algo-tabs">
        {Object.entries(PRESETS).map(([label, make]) => (
          <button key={label} className="algo-tab" disabled={playing} onClick={() => useValues(make())}>{label}</button>
        ))}
        <input className="algo-tab" value={custom} disabled={playing} placeholder="Your numbers: 5, 2, 9 (Enter)"
          aria-label="Custom array, press Enter to apply" onChange={(e) => setCustom(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && applyCustom()} />
      </div>

      <p className="algo-blurb">
        Challenge: {mode === 'sort'
          ? `find an input that makes ${algo.name} do the most comparisons, then the fewest.`
          : 'find a target that takes the most checks. Can one input beat it?'}
      </p>

      <SortDiagram
        key={algoKey}
        values={arr}
        frame={frame}
        duration={Math.round(Math.min(480, 850 / stepsPerSecond(speed)))}
      />

      <Transport total={framesRef.current.length} current={stepIdx} playing={playing}
        onSeek={setStepIdx} onPlay={handlePlay} onPause={stop} onStep={handleStep} onBack={handleBack} />

      {/* step-synced Java trace for the annotated algorithms */}
      <JavaTracePanel
        code={TRACE_SOURCES[algoId] || GUIDES[algoId].code}
        caption={`${algoId}-trace.java`}
        frame={frame && (TRACE_SOURCES[algoId] ? frame
          : { ...frame, javaLine: traceLine(algoId, GUIDES[algoId].code, frame.note) })}
      />

      <div className="viz-status">
        <p className="viz-note" role="status" aria-live="polite">
          {frame ? frame.note : 'Press Play to start — or Step through one comparison at a time.'}
        </p>
        {frame?.stats && (
          <p className="viz-stats">
            {frame.stats.comparisons} comparisons · {frame.stats.swaps + (frame.stats.merges || 0)} writes
          </p>
        )}
      </div>

      <AlgorithmGuide
        title={`${algo.name} — the ideas and the code`}
        explain={GUIDES[algoId].explain}
        code={GUIDES[algoId].code}
        caption={`${algo.id}-skeleton.java`}
      />
    </div>
  );
}
