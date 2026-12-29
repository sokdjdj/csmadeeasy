// Study notes — Chapter 5: Arrays, week 5
export const week5 = {
  id: 'week5',
  week: 5,
  title: 'Arrays',
  subtitle: 'Collections of same-type values under one name: indexing, iteration, 2-D tables, and the three classic array algorithms — bubble sort, linear and binary search.',
  chapters: [
    {
      id: 'ch5',
      title: 'Arrays',
      topics: [
        // ---------- basics ----------
        {
          id: 'ch5-basics',
          title: 'Array Fundamentals',
          goal: 'Declare, construct, initialise and index arrays — and internalise the zero-to-N−1 rule.',
          blocks: [
            { t: 'p', text: 'An **array** is a sequence of values of the **same type**, stored in contiguous memory under one name. Each value (element) is reached by its numeric **index**.' },
            { t: 'code', caption: 'Declaration + construction with new', code:
`typeofArray[] name = new typeofArray[length];

char[] line = new char[100];
double[] score = new double[20];` },
            { t: 'callout', kind: 'key', title: 'Zero to N−1, always', text: 'An array of size N is indexed **0 to N−1**. `num[0]` is the first element; `num[N−1]` is the last. Accessing `num[N]` throws an **ArrayIndexOutOfBoundsException** — Java checks every index at runtime.' },
            { t: 'callout', kind: 'tip', title: 'Default values', text: 'Freshly constructed arrays are pre-filled: **0** for numeric types, **false** for boolean, **null** for references/String. No garbage values in Java.' },
            { t: 'h', text: 'Initialisation — the literal shortcut' },
            { t: 'code', caption: 'Array initialiser lists', code:
`int[] number = {1, 2, 3, 4, 5, 6};          // size 6, fixed by the list
String[] name = {"one", "two", "three"};` },
            { t: 'h', text: 'Every array knows its length' },
            { t: 'code', caption: 'length is a field, not a method', code:
`for (int i = 0; i < num.length; i++)
    System.out.println(num[i]);   // classic index loop` },
            { t: 'callout', kind: 'warning', title: 'length vs length()', text: 'Arrays use the **field** `num.length` (no parentheses). Strings use the **method** `s.length()` (with parentheses). Mixing them up is a compile error.' },
            { t: 'h', text: 'The for-each loop' },
            { t: 'code', caption: 'Read-only iteration', code:
`for (int value : number)
    System.out.println(value);` },
            { t: 'callout', kind: 'key', title: 'for-each cannot modify', text: '`value` is a **copy** of each element — assigning to it does not change the array. Use the classic index loop to modify elements: `num[i] = r.nextInt(101);`' },
            { t: 'p', text: 'Java arrays are a **reference type** — the variable stores the memory address of the array, not the elements themselves. That matters when arrays are passed to methods (Chapter 6).' },
            { t: 'quiz', quizId: 'quiz-ch5-basics', title: 'Pop Quiz — Array Fundamentals', questions: [
              { type: 'mcq', prompt: 'What are the legal indexes for `double[] score = new double[20];`?',
                options: ['1 to 20', '0 to 20', '0 to 19', '0 to 21'],
                answer: 2, explain: 'Size N indexes run 0 to N−1. score[20] would throw ArrayIndexOutOfBoundsException.' },
              { type: 'output', prompt: 'What does this print?',
                code: 'int[] a = {10, 20, 30};\nSystem.out.println(a[1]);',
                options: ['10', '20', '30', 'ArrayIndexOutOfBoundsException'],
                answer: 1, explain: 'a[1] is the SECOND element — indexes start at 0, so 10 is a[0] and 20 is a[1].' },
              { type: 'mcq', prompt: 'What are the contents of `int[] n = new int[5];` immediately after construction?',
                options: ['Random garbage', 'All zeros', 'All nulls', 'Undefined'],
                answer: 1, explain: 'Numeric arrays default to 0 (boolean to false, references to null). No garbage in Java.' },
              { type: 'mcq', prompt: 'Which correctly gets the number of elements in array `num`?',
                options: ['`num.length()`', '`num.length`', '`num.size`', '`length(num)`'],
                answer: 1, explain: 'Arrays expose length as a field — no parentheses. `length()` is the String method.' },
              { type: 'truefalse', prompt: 'This code doubles every element of the array: `for (int v : num) v = v * 2;`',
                options: ['True', 'False'],
                answer: 1, explain: 'v is a copy of each element — modifying it changes nothing in the array. Modification requires the index loop `num[i] *= 2`.' },
              { type: 'error', prompt: 'What happens at runtime?',
                code: 'int[] n = {1, 2, 3};\nSystem.out.println(n[3]);',
                options: ['Prints 0', 'Compile error', 'ArrayIndexOutOfBoundsException', 'Prints null'],
                answer: 2, explain: 'n has indexes 0–2. n[3] is one past the end — Java throws ArrayIndexOutOfBoundsException at runtime (this is why the question type "identify the exception" exists).' },
            ]},
          ],
        },
        // ---------- 2D ----------
        {
          id: 'ch5-2d',
          title: 'Multidimensional & Ragged Arrays',
          goal: 'Represent tables with two indexes, and understand rows of different lengths.',
          blocks: [
            { t: 'p', text: 'Java allows arrays with more than one index. A two-index array naturally represents a **table**: first subscript = row, second = column.' },
            { t: 'code', caption: '2-D declaration and initialisation', code:
`double[][] scoreTable = new double[4][5];   // 4 rows, 5 columns

int[][] matrix = { {1, 2}, {4, 5} };        // 2 rows, 2 columns
// matrix[1][0] is 4 — row 1, column 0` },
            { t: 'h', text: 'Ragged arrays — rows of different lengths' },
            { t: 'code', caption: 'Each row is its own array', code:
`int[][] num = new int[3][];    // 3 rows, lengths unknown yet
num[0] = new int[3];           // row 0 has 3 columns
num[1] = new int[10];          // row 1 has 10
num[2] = new int[5];           // row 2 has 5` },
            { t: 'callout', kind: 'key', title: 'Why ragged works', text: 'A 2-D array in Java is really **an array of arrays**. Each row is a separate 1-D array that can be constructed with its own length.' },
            { t: 'quiz', quizId: 'quiz-ch5-2d', title: 'Pop Quiz — Multidimensional Arrays', questions: [
              { type: 'mcq', prompt: 'How many elements does `double[][] t = new double[4][5];` hold?',
                options: ['9', '20', '45', 'Depends on data'],
                answer: 1, explain: '4 rows × 5 columns = 20 elements, addressed t[0][0] through t[3][4].' },
              { type: 'output', prompt: 'What does this print?',
                code: 'int[][] m = { {1, 2}, {4, 5} };\nSystem.out.println(m[1][0]);',
                options: ['1', '2', '4', '5'],
                answer: 2, explain: 'm[1] is the second row {4, 5}; index [0] into that row gives 4.' },
              { type: 'mcq', prompt: 'What is a ragged array?',
                options: [
                  'A 2-D array that was constructed incorrectly',
                  'A 2-D array whose rows have different lengths',
                  'An array with no elements',
                  'An array of Strings',
                ],
                answer: 1, explain: 'Rows are independent arrays, so each may have its own column count — like num[0] of length 3 and num[1] of length 10 in the lecture.' },
              { type: 'truefalse', prompt: 'In `int[][] num = new int[3][10];`, all three rows share one storage block of 30 ints.',
                options: ['True', 'False'],
                answer: 1, explain: 'Conceptually Java builds 3 separate row arrays of 10 — a 2-D array is an array of arrays, which is exactly what makes ragged arrays possible.' },
            ]},
          ],
        },
        // ---------- algorithms ----------
        {
          id: 'ch5-algorithms',
          title: 'Bubble Sort, Linear & Binary Search',
          goal: 'Master the three array algorithms the course builds on — and know when each is appropriate.',
          blocks: [
            { t: 'p', text: 'Three applications appear again and again: **summing** elements (a plain loop), **sorting** (bubble sort) and **searching** (linear and binary).' },
            { t: 'code', caption: 'Summing an array', code:
`int[] a = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
int total = 0;
for (int i = 0; i < a.length; i++)
    total += a[i];` },
            { t: 'h', text: 'Bubble sort — neighbours swap until ordered' },
            { t: 'code', caption: 'Nested passes, successive pairs', code:
`// control number of passes
for (int pass = 1; pass < b.length; pass++)
    // control number of comparison
    for (int i = 0; i < b.length - 1; i++)
        if (b[i] > b[i + 1]) {          // pair out of order?
            int hold = b[i];            // classic three-line swap
            b[i] = b[i + 1];
            b[i + 1] = hold;
        }` },
            { t: 'callout', kind: 'key', title: 'How it works', text: 'Each pass compares **successive pairs**; an out-of-order pair is swapped, else left alone. After each full pass, the largest remaining value has "bubbled" to its final position. It needs several passes over the data.' },
            { t: 'callout', kind: 'tip', title: 'The three-line swap', text: '`hold = b[i]; b[i] = b[i+1]; b[i+1] = hold;` — a temporary variable is required. Writing `b[i] = b[i+1]` first destroys the old b[i] forever.' },
            { t: 'h', text: 'Linear search — check every element' },
            { t: 'code', caption: 'Returns the index, or -1 if absent', code:
`for (int cnt = 0; cnt < arrayName.length; cnt++)
    if (arrayName[cnt] == searchKey)
        return cnt;        // found at position cnt
return -1;                 // key not found` },
            { t: 'p', text: 'Searches from first position to last in a linear progression. **Works well for small or unsorted arrays.**' },
            { t: 'h', text: 'Binary search — halve, and halve again' },
            { t: 'code', caption: 'Requires a SORTED array', code:
`int low = 0;
int high = arrayName.length - 1;
int middle;

while (low <= high) {
    middle = (low + high) / 2;
    if (key == arrayName[middle])
        return middle;             // found
    else if (key < arrayName[middle])
        high = middle - 1;         // discard upper half
    else
        low = middle + 1;          // discard lower half
}
return -1;                         // key not found` },
            { t: 'callout', kind: 'key', title: 'Why it is fast', text: 'Each comparison **eliminates half** of the remaining candidates. Works well for **large and sorted** arrays — sorting is the price of admission.' },
            { t: 'callout', kind: 'warning', title: 'Binary search on unsorted data', text: 'The halving logic assumes order. On an unsorted array it discards the half that may contain the key and returns wrong results — silently, with no exception.' },
            { t: 'quiz', quizId: 'quiz-ch5-algorithms', title: 'Pop Quiz — Sort & Search', questions: [
              { type: 'mcq', prompt: 'Which search technique works on an UNSORTED array?',
                options: ['Binary search', 'Linear search', 'Both', 'Neither'],
                answer: 1, explain: 'Linear search checks every element in order — no ordering assumption. Binary search requires ascending order.' },
              { type: 'mcq', prompt: 'What does a search method conventionally return when the key is not found?',
                options: ['0', '−1', 'null', 'It throws an exception'],
                answer: 1, explain: '−1 is the standard "not found" sentinel — it cannot collide with a real index, since indexes start at 0.' },
              { type: 'output', prompt: 'A binary search runs on a 1000-element sorted array, worst case. About how many comparisons?',
                code: '// array length 1000',
                options: ['1000', '~500', '~10', '~100'],
                answer: 2, explain: 'Halving 1000: 500 → 250 → 125 → … reaches 1 in about 10 steps (2¹⁰ = 1024). That log-time behaviour is the whole point of binary search.' },
              { type: 'error', prompt: 'Why does this swap fail?',
                code: 'b[i] = b[i + 1];\nb[i + 1] = b[i];',
                options: [
                  'The first line overwrites b[i], so the original value is lost',
                  'Arrays cannot be swapped',
                  'i+1 is out of bounds',
                  'Nothing is wrong',
                ],
                answer: 0, explain: 'After the first assignment b[i] holds b[i+1]\'s value — the original b[i] is destroyed. The `hold` temporary in the lecture\'s swap preserves it.' },
              { type: 'mcq', prompt: 'In bubble sort, what is guaranteed after the first complete pass?',
                options: [
                  'The array is sorted',
                  'The smallest element is at the front',
                  'The largest element is at the end',
                  'Nothing is guaranteed',
                ],
                answer: 2, explain: 'Each pass carries the largest remaining value rightward to its final slot — so after pass 1 the maximum sits at the last index. Full sorting needs several passes.' },
              { type: 'output', prompt: 'What does this print?',
                code: 'int[] a = {2, 4, 6, 8, 10};\n// linear search for 8\nfor (int c = 0; c < a.length; c++)\n    if (a[c] == 8) { System.out.println(c); break; }',
                options: ['8', '3', '4', '-1'],
                answer: 1, explain: 'Linear search finds 8 at index 3 (the 4th element, counting from 0) after 4 comparisons.' },
            ]},
          ],
        },
      ],
    },
  ],
};
