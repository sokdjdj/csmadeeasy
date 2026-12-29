// Tutorial Guide — Tutorial 5, Tutorial 6 and Lab 5 (WIX1002, Chapter 5-6)
// Techniques used stay within the chapters covered so far.

export const tutorial5 = {
  id: 'tutorial5',
  title: 'Tutorial 5 — Arrays',
  subtitle: 'Declarations, tracing, occurrences, reversal, and binary conversion.',
  questions: [
    {
      id: 't5q1',
      title: 'Q1 — Declarations and initialisations',
      statement: 'a. Declare an array for 12 floating point numbers. b. Initialise an array with the values A to E. c. Declare an array for 100 student names. d. Declare a 6-row 2-column integer table. e. Display all values of an array named contact on separate lines.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Three declaration patterns exist: `new type[size]`, the literal `{...}` list, and 2-D `new type[rows][cols]`. Pick by whether the values are known upfront.' },
        { level: 2, label: 'Approach', text: 'a: `double[] a = new double[12];` — b: `char[] g = {\'A\',\'B\',\'C\',\'D\',\'E\'};` — c: `String[] name = new String[100];` — d: `int[][] t = new int[6][2];` — e: a for loop with println per element.' },
        { level: 3, label: 'Architecture', text: 'Uninitialised arrays get defaults (0.0 / null); known values deserve literal lists. For (e) the classic index loop `for (int i = 0; i < contact.length; i++)` is the safest form — it works for printing and would extend to modification, which for-each cannot do.' },
        { level: 4, label: 'Skeleton', text: "double[] a = new double[12];\nchar[] grade = {'A','B','C','D','E'};\nString[] name = new String[100];\nint[][] t = new int[6][2];\nfor (int i = 0; i < contact.length; i++)\n    System.out.println(contact[i]);" },
      ],
      answer: {
        code:
`// (a) 12 floating point numbers
double[] value = new double[12];

// (b) the values A to E
char[] grade = {'A', 'B', 'C', 'D', 'E'};

// (c) 100 student names
String[] name = new String[100];

// (d) table with 6 rows, 2 columns of integers
int[][] table = new int[6][2];

// (e) display all values of contact, one per line
for (int i = 0; i < contact.length; i++) {
    System.out.println(contact[i]);
}`,
        explanation: 'Each choice follows the size-vs-values rule: `new` when only the size is known (defaults fill it), a literal list when the contents are fixed. The display loop uses the classic index form with `contact.length` (the field, not the method) as the bound.',
      },
    },
    {
      id: 't5q2',
      title: 'Q2 — Correct four broken array snippets',
      statement: 'Correct the errors: (a) String[] code = {\'AAA\', \'AAB\', \'AAC\', \'AAD\'}; (b) int[] num = new num[10]; with loop k<=num.length(); (c) int[][] t = new int[3][]; then t[1][2] = 5; (d) score[++i] = 100; when i = 4 and score has size 5.',
      hints: [
        { level: 1, label: 'Nudge', text: 'One error per snippet, each a different rule: **quote type**, **type name in new**, **ragged rows not constructed**, and **index out of bounds**.' },
        { level: 2, label: 'Approach', text: '(a) Strings need DOUBLE quotes: {"AAA", ...}. (b) `new int[10]`, and the loop bound is `k < num.length` (field, strict). (c) the row must exist first: `t[1] = new int[3];` before writing t[1][2]. (d) ++i makes the index 5 — out of bounds for size 5; initialise i = 3 or use i++ semantics carefully.' },
        { level: 3, label: 'Architecture', text: 'Every snippet violates a distinct array law: single quotes are char literals so {\'AAA\'} cannot compile; `new num[10]` names the variable not the type; `new int[3][]` creates 3 null row references — the ragged pattern REQUIRES constructing each row; and a size-5 array indexes 0..4, so index 5 (from ++i on i=4) throws ArrayIndexOutOfBoundsException at run time.' },
        { level: 4, label: 'Skeleton', text: '(a) String[] code = {"AAA", "AAB", "AAC", "AAD"};\n(b) int[] num = new int[10];\n    for (int k = 0; k < num.length; k++)\n        sum += num[k];\n(c) t[1] = new int[3]; t[1][2] = 5;\n(d) int i = 3; score[++i] = 100;   // index 4 — legal' },
      ],
      answer: {
        code:
`// (a) double quotes for String literals
String[] code = {"AAA", "AAB", "AAC", "AAD"};

// (b) the type name in new; length is a field; strict <
int[] num = new int[10];
for (int k = 0; k < num.length; k++) {
    sum += num[k];        // sum the ELEMENT, not the array
}

// (c) construct the ragged row before indexing it
int[][] t = new int[3][];
t[1] = new int[3];
t[1][2] = 5;

// (d) keep the index within 0..4
int i = 3;
score[++i] = 100;         // writes score[4] — the last slot`,
        explanation: 'Four laws, four fixes: String literals use double quotes; `new` needs the TYPE; a 2-D array of unset rows contains null row references until each is constructed; and ++i on i=4 evaluates to 5, one past the end of a size-5 array. Note also `sum += num[k]` — adding the whole array (num) makes no sense; you accumulate elements.',
      },
    },
    {
      id: 't5q3',
      title: 'Q3 — Trace the marks array',
      statement: 'int[] marks = new int[5]; int i = 0, j = 1; then: marks[i]=12; marks[j]=marks[i]+19; marks[j-1]=marks[j]*marks[j]; marks[j*3]=marks[i+1]; marks[++j]=marks[i]%5; marks[2*j]=marks[j-1]; What are the final values?',
      hints: [
        { level: 1, label: 'Nudge', text: 'Trace ONE line at a time, updating i and j on paper. Careful with `++j` — it changes j BEFORE the index is computed.' },
        { level: 2, label: 'Approach', text: 'marks[0]=12 → marks[1]=31 → marks[0]=31*31=961 → marks[3]=marks[1]=31 → ++j makes j=2, so marks[2]=marks[0]%5=961%5=1 → 2*j=4, marks[4]=marks[1]=31.' },
        { level: 3, label: 'Architecture', text: 'The trace discipline: evaluate the index expressions FIRST (i, j-1, j*3, ++j, 2*j), then the value expressions, then assign. ++j at line 5 is the pivot — after it, j is 2, so the last line writes index 4. Every value read (marks[i+1], marks[j-1]) uses the CURRENT array contents, which earlier lines have already changed.' },
        { level: 4, label: 'Skeleton', text: '// line by line:\n// marks[0]=12\n// marks[1]=12+19=31\n// marks[0]=31*31=961\n// marks[3]=marks[1]=31\n// j becomes 2; marks[2]=961%5=1\n// 2*j=4; marks[4]=marks[1]=31\n// final: {961, 31, 1, 31, 31}' },
      ],
      answer: {
        code:
`int[] marks = new int[5];
int i = 0, j = 1;

marks[i] = 12;                    // marks[0] = 12
marks[j] = marks[i] + 19;         // marks[1] = 31
marks[j-1] = marks[j] * marks[j]; // marks[0] = 31 * 31 = 961
marks[j*3] = marks[i+1];          // marks[3] = marks[1] = 31
marks[++j] = marks[i] % 5;        // j = 2; marks[2] = 961 % 5 = 1
marks[2*j] = marks[j-1];          // marks[4] = marks[1] = 31

// Final array: {961, 31, 1, 31, 31}`,
        explanation: 'The two traps both fire in line 5: ++j increments j to 2 BEFORE computing the index, and marks[i] is read as 961 (the value line 3 wrote), not 12. After that, 2*j = 4 lands the final write in the last slot. Result: 961, 31, 1, 31, 31.',
      },
    },
    {
      id: 't5q4',
      title: 'Q4 — Count occurrences of "the"',
      statement: 'Write statements that display the number of occurrences of the word "the" (case sensitive) in a String array named sentence.',
      hints: [
        { level: 1, label: 'Nudge', text: 'A counter plus a loop over the array, with an **exact equality** test per element. Case sensitive rules out equalsIgnoreCase.' },
        { level: 2, label: 'Approach', text: '`int count = 0;` then for each element: `if (sentence[k].equals("the")) count++;`. Print count after the loop. Use the index loop (or for-each — reading is fine).' },
        { level: 3, label: 'Architecture', text: 'The counting pattern: initialise the counter to 0 BEFORE the loop, test equality with .equals (== compares references — the Chapter 3 lesson), and report after the loop ends. "The" or "THE" do not match — the question demands case sensitivity, so plain equals is exactly right.' },
        { level: 4, label: 'Skeleton', text: 'int count = 0;\nfor (int k = 0; k < sentence.length; k++) {\n    if (sentence[k].equals("the"))\n        count++;\n}\nSystem.out.println(count);' },
      ],
      answer: {
        code:
`int count = 0;

for (int k = 0; k < sentence.length; k++) {
    if (sentence[k].equals("the")) {
        count++;
    }
}

System.out.println("Occurrences of \\"the\\": " + count);`,
        explanation: 'The accumulator pattern applied to arrays: a counter, a loop, an exact .equals test. equals is case sensitive by design here — "The" would NOT count, which is precisely what the question specifies. Using == instead would compare references and (almost) always fail.',
      },
    },
    {
      id: 't5q5',
      title: 'Q5 — Reverse array and strings',
      statement: 'Display the String array named sentence in reverse order — each string element displayed in reverse as well.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Two reversals: iterate the array **backwards** (index loop from length−1 down), and reverse each string with **charAt** and a backwards inner loop.' },
        { level: 2, label: 'Approach', text: 'Outer: `for (int k = sentence.length - 1; k >= 0; k--)`. Inner: build a reversed copy of sentence[k] by walking from the last character: `for (int c = s.length()-1; c >= 0; c--) rev += s.charAt(c);` then print rev.' },
        { level: 3, label: 'Architecture', text: 'Reversal = walking indices backwards, twice, nested. The string length comes from `length()` (the METHOD — it is a String), the array length from `length` (the FIELD — it is an array); mixing them is the classic compile error. Concatenation builds the reversed string character by character.' },
        { level: 4, label: 'Skeleton', text: 'for (int k = sentence.length - 1; k >= 0; k--) {\n    String rev = "";\n    for (int c = sentence[k].length() - 1; c >= 0; c--)\n        rev += sentence[k].charAt(c);\n    System.out.println(rev);\n}' },
      ],
      answer: {
        code:
`for (int k = sentence.length - 1; k >= 0; k--) {
    String rev = "";
    for (int c = sentence[k].length() - 1; c >= 0; c--) {
        rev += sentence[k].charAt(c);
    }
    System.out.println(rev);
}`,
        explanation: 'Both loops start at the last index and walk down — the outer over array elements (sentence.length−1 … 0), the inner over characters (length()−1 … 0). Note the two length forms: the field for the array, the method for each String. "reverse" becomes "esrever" on its way out.',
      },
    },
    {
      id: 't5q6',
      title: 'Q6 — Random to 8-bit binary',
      statement: 'Generate one random integer within 0–255. Convert it to binary and store the bits in an 8-bit array. Then display the binary number.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The digit-extraction pattern from Lab 2, in base 2: `% 2` reads the lowest bit, `/ 2` removes it. Repeat 8 times to fill the array — from which end?' },
        { level: 2, label: 'Approach', text: '`int n = r.nextInt(256);` (0–255 inclusive = 256 values). Loop i from 0 to 7: `bits[i] = n % 2; n = n / 2;`. Since bits[0] holds the LOWEST bit, display the array BACKWARDS (index 7 down to 0).' },
        { level: 3, label: 'Architecture', text: 'Modulo-division extracts digits least-significant first — that is a property of the algorithm, so bits[] fills backwards relative to how numbers are written. The display loop must therefore run from index 7 down to 0. Keep a copy of n if you still need the decimal value afterwards. 8 iterations exactly, because 255 < 2⁸.' },
        { level: 4, label: 'Skeleton', text: 'Random r = new Random();\nint n = r.nextInt(256);\nint[] bits = new int[8];\nfor (int i = 0; i < 8; i++) {\n    bits[i] = n % 2;\n    n = n / 2;\n}\nfor (int i = 7; i >= 0; i--)\n    System.out.print(bits[i]);' },
      ],
      answer: {
        code:
`import java.util.Random;

public class BinaryDisplay {
    public static void main(String[] args) {
        Random r = new Random();
        int n = r.nextInt(256);          // 0 to 255 inclusive
        int original = n;

        int[] bits = new int[8];
        for (int i = 0; i < 8; i++) {
            bits[i] = n % 2;             // lowest bit first
            n = n / 2;
        }

        System.out.print(original + " in binary: ");
        for (int i = 7; i >= 0; i--) {   // most significant bit first
            System.out.print(bits[i]);
        }
        System.out.println();
    }
}`,
        explanation: 'The modulo-division digit pattern (Lab 2 Q5) in base 2: n % 2 reads the lowest bit, n / 2 shifts right. bits[0] ends up holding the least significant bit, so the display loop walks from 7 down to 0 to print the conventional MSB-first binary. nextInt(256) covers 0–255 exactly — 8 bits.',
      },
    },
  ],
};

export const lab5 = {
  id: 'lab5',
  title: 'Lab 5 — Arrays',
  subtitle: 'Score statistics, non-duplicate randoms, 2-D work hours, matrix rotation, searching compared, Pascal triangle.',
  questions: [
    {
      id: 'l5q1',
      title: 'Q1 — Student score statistics',
      statement: 'Randomly generate N student scores (0–100), N entered by the user. Store the scores in an array, then display the list, the highest, the lowest and the average.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Three passes over one array: **fill** with random values, then compute **statistics** — highest and lowest start from the first element, not from 0.' },
        { level: 2, label: 'Approach', text: 'Read N, construct `int[] score = new int[n]`, fill with `r.nextInt(101)`. Display all with a loop. For max/min, initialise both to score[0] and update in a second loop. Average: `(double) sum / n` with `%.2f`.' },
        { level: 3, label: 'Architecture', text: 'The array is essential here — the statistics all need to revisit the data, so generate once, store, then analyse. Max/min MUST be seeded from score[0]: starting max at 0 fails on all-negative data (and starting min at 101 is fragile). The cast before dividing is the integer-division fix.' },
        { level: 4, label: 'Skeleton', text: 'int n = in.nextInt();\nint[] score = new int[n];\nfor (int i = 0; i < n; i++)\n    score[i] = r.nextInt(101);\nint max = score[0], min = score[0], sum = 0;\nfor (int i = 0; i < n; i++) {\n    if (score[i] > max) max = score[i];\n    if (score[i] < min) min = score[i];\n    sum += score[i];\n}\nSystem.out.printf("Average: %.2f%n", (double) sum / n);' },
      ],
      answer: {
        code:
`import java.util.Random;
import java.util.Scanner;

public class ScoreStats {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        Random r = new Random();

        System.out.print("Enter number of students: ");
        int n = in.nextInt();

        int[] score = new int[n];
        for (int i = 0; i < score.length; i++) {
            score[i] = r.nextInt(101);      // 0 to 100 inclusive
        }

        System.out.print("Scores: ");
        for (int i = 0; i < score.length; i++) {
            System.out.print(score[i] + " ");
        }
        System.out.println();

        int max = score[0];
        int min = score[0];
        int sum = 0;
        for (int i = 0; i < score.length; i++) {
            if (score[i] > max) max = score[i];
            if (score[i] < min) min = score[i];
            sum += score[i];
        }

        System.out.println("Highest: " + max);
        System.out.println("Lowest: " + min);
        System.out.printf("Average: %.2f%n", (double) sum / n);
    }
}`,
        explanation: 'Generate-then-analyse: the array preserves the data across three separate passes (display, statistics, average). Max and min are seeded from score[0] — the pattern that works for any value range — and the cast keeps the average a true decimal. nextInt(101) gives exactly 0–100.',
      },
    },
    {
      id: 'l5q2',
      title: 'Q2 — Ten non-duplicate random integers',
      statement: 'Generate 10 non-duplicate random integers within 0 to 20.',
      hints: [
        { level: 1, label: 'Nudge', text: '"Non-duplicate" means each new number must be **checked against the ones already stored** before it is accepted. Think about what you compare against.' },
        { level: 2, label: 'Approach', text: 'Store accepted values in `int[] num = new int[10]`, keep a count of how many are accepted. For each candidate: loop over the accepted prefix checking equality; only if no match, append it. Repeat until count reaches 10.' },
        { level: 3, label: 'Architecture', text: 'A while loop driven by count (not a for loop over positions — rejections must not advance the slot) wraps a linear membership search. The search compares candidate against num[0..count−1]; a match means reject and draw again. This "rejection sampling" is the standard pre-Shuffle approach with only array techniques.' },
        { level: 4, label: 'Skeleton', text: 'int[] num = new int[10];\nint count = 0;\nwhile (count < 10) {\n    int candidate = r.nextInt(21);     // 0-20\n    boolean duplicate = false;\n    for (int i = 0; i < count; i++)\n        if (num[i] == candidate) { duplicate = true; break; }\n    if (!duplicate) {\n        num[count] = candidate;\n        count++;\n    }\n}' },
      ],
      answer: {
        code:
`import java.util.Random;

public class NonDuplicate {
    public static void main(String[] args) {
        Random r = new Random();
        int[] num = new int[10];
        int count = 0;

        while (count < 10) {
            int candidate = r.nextInt(21);      // 0 to 20 inclusive
            boolean duplicate = false;

            for (int i = 0; i < count; i++) {
                if (num[i] == candidate) {
                    duplicate = true;
                    break;
                }
            }

            if (!duplicate) {
                num[count] = candidate;
                count++;
            }
        }

        for (int i = 0; i < num.length; i++) {
            System.out.print(num[i] + " ");
        }
        System.out.println();
    }
}`,
        explanation: 'Rejection sampling: draw a candidate, run a linear search over the accepted prefix (num[0..count−1]), accept only on a miss. The while loop is essential — a for over positions would advance past a slot even when the candidate was rejected. count tracks both "how many accepted" and "the next free index".',
      },
    },
    {
      id: 'l5q3',
      title: 'Q3 — Work hours table',
      statement: 'Randomly generate seven-day work hours (1–8) for N employees. Display the work hours in seven days and the total hours for each employee.',
      hints: [
        { level: 1, label: 'Nudge', text: 'One row per employee, seven columns per row — a 2-D array `hours[N][7]`, with a row sum per employee.' },
        { level: 2, label: 'Approach', text: 'Fill `hours[e][d] = r.nextInt(8) + 1` (nextInt(8) is 0–7, +1 shifts to 1–8). Display row by row, summing each row into total and printing it after the row.' },
        { level: 3, label: 'Architecture', text: 'The 2-D structure maps directly to the problem: rows = employees, columns = days. The range formula `nextInt(max − min + 1) + min` gives nextInt(8) + 1 for 1–8. The row sum resets to 0 for EACH employee — the accumulator lives inside the outer loop.' },
        { level: 4, label: 'Skeleton', text: 'int[][] hours = new int[n][7];\nfor (int e = 0; e < n; e++) {\n    int total = 0;\n    for (int d = 0; d < 7; d++) {\n        hours[e][d] = r.nextInt(8) + 1;\n        total += hours[e][d];\n        System.out.print(hours[e][d] + " ");\n    }\n    System.out.println("= " + total);\n}' },
      ],
      answer: {
        code:
`import java.util.Random;
import java.util.Scanner;

public class WorkHours {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        Random r = new Random();

        System.out.print("Enter number of employees: ");
        int n = in.nextInt();

        int[][] hours = new int[n][7];

        for (int e = 0; e < n; e++) {
            int total = 0;
            for (int d = 0; d < 7; d++) {
                hours[e][d] = r.nextInt(8) + 1;   // 1 to 8
                total += hours[e][d];
                System.out.print(hours[e][d] + " ");
            }
            System.out.println("Total: " + total);
        }
    }
}`,
        explanation: 'Rows are employees, columns are days — the natural 2-D mapping. The range formula yields nextInt(8)+1 for 1–8. The row total resets inside the outer loop (each employee gets a fresh accumulator) and prints immediately after that employee\'s row. Fill and display share one pass: generation, summation and printing interleave safely because each cell is written exactly once.',
      },
    },
    {
      id: 'l5q4',
      title: 'Q4 — Rotate a 3×3 matrix 90° clockwise',
      statement: 'Rotate a 3 by 3 matrix 90 degrees clockwise.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Where does element (r, c) land after a 90° clockwise turn? Picture the top-left corner — it becomes the top-RIGHT. Derive the mapping, then build a NEW matrix.' },
        { level: 2, label: 'Approach', text: 'The rule: `rotated[c][n-1-r] = m[r][c]`. Fill rotated by copying every element through that formula, then display rotated.' },
        { level: 3, label: 'Architecture', text: 'Row r of the old matrix becomes column (n−1−r) of the new one — the top row (r=0) becomes the rightmost column (c=2), which is exactly the clockwise behaviour. Writing into the SAME matrix would overwrite values you still need, so a second matrix is required. Initialise m with values first (random or literal) so the rotation is observable.' },
        { level: 4, label: 'Skeleton', text: 'int[][] m = {{1,2,3},{4,5,6},{7,8,9}};\nint[][] rot = new int[3][3];\nfor (int r = 0; r < 3; r++)\n    for (int c = 0; c < 3; c++)\n        rot[c][2 - r] = m[r][c];\n// display rot row by row' },
      ],
      answer: {
        code:
`public class RotateMatrix {
    public static void main(String[] args) {
        int[][] m = {{1, 2, 3},
                     {4, 5, 6},
                     {7, 8, 9}};

        int[][] rot = new int[3][3];

        for (int r = 0; r < 3; r++) {
            for (int c = 0; c < 3; c++) {
                rot[c][2 - r] = m[r][c];   // (r,c) -> (c, n-1-r)
            }
        }

        for (int r = 0; r < 3; r++) {
            for (int c = 0; c < 3; c++) {
                System.out.print(rot[r][c] + " ");
            }
            System.out.println();
        }
    }
}`,
        explanation: 'The mapping (r, c) → (c, n−1−r) sends the top row to the right column — verified on the example: 1 2 3 on top becomes 1 4 7 down the left, i.e. the matrix {{7,4,1},{8,5,2},{9,6,3}}. A separate output matrix is mandatory: rotating in place would destroy source values before they are copied. Any square n works by replacing 2−r with n−1−r.',
      },
    },
    {
      id: 'l5q5',
      title: 'Q5 — Descending sort and search compared',
      statement: 'Generate 20 random integers (0–100). Sort in descending order, read a search key, and search with BOTH linear and binary search to compare performance.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Three stages: generate, **sort descending**, then run both searches and **count comparisons** for each. Binary search needs the array sorted — descending order changes the halving conditions!' },
        { level: 2, label: 'Approach', text: 'Bubble sort with the comparison flipped: `if (b[i] < b[i+1]) swap`. Linear search counts every comparison until found. Binary search on a DESCENDING array: if key > middle, search the LEFT half (high = mid − 1); if key < middle, search the RIGHT half (low = mid + 1) — the reverse of ascending.' },
        { level: 3, label: 'Architecture', text: 'The comparison counter is a variable incremented inside each search loop — it measures work the same way for both algorithms, making them comparable. The binary-search conditions must match the sort direction: in a descending array, larger values sit at smaller indexes, so a key bigger than the middle element means look LEFT. Report both counts, or "not found" if the key is absent (both searches must agree!).' },
        { level: 4, label: 'Skeleton', text: '// after descending bubble sort:\nint linearCount = 0;\nfor (int i = 0; i < a.length; i++) {\n    linearCount++;\n    if (a[i] == key) { found = i; break; }\n}\nint low = 0, high = a.length - 1, binaryCount = 0;\nwhile (low <= high) {\n    int mid = (low + high) / 2;\n    binaryCount++;\n    if (key == a[mid]) { found = mid; break; }\n    else if (key > a[mid]) high = mid - 1;   // descending!\n    else low = mid + 1;\n}' },
      ],
      answer: {
        code:
`import java.util.Random;
import java.util.Scanner;

public class SearchCompare {
    public static void main(String[] args) {
        Random r = new Random();
        int[] a = new int[20];

        for (int i = 0; i < a.length; i++) {
            a[i] = r.nextInt(101);
        }

        // bubble sort, DESCENDING (swap when left < right)
        for (int pass = 1; pass < a.length; pass++) {
            for (int i = 0; i < a.length - 1; i++) {
                if (a[i] < a[i + 1]) {
                    int hold = a[i];
                    a[i] = a[i + 1];
                    a[i + 1] = hold;
                }
            }
        }

        for (int i = 0; i < a.length; i++) {
            System.out.print(a[i] + " ");
        }
        System.out.println();

        Scanner in = new Scanner(System.in);
        System.out.print("Enter number to search: ");
        int key = in.nextInt();

        // linear search with comparison count
        int linearIndex = -1;
        int linearCount = 0;
        for (int i = 0; i < a.length; i++) {
            linearCount++;
            if (a[i] == key) {
                linearIndex = i;
                break;
            }
        }

        // binary search, adapted to DESCENDING order
        int binaryIndex = -1;
        int binaryCount = 0;
        int low = 0;
        int high = a.length - 1;
        while (low <= high) {
            int mid = (low + high) / 2;
            binaryCount++;
            if (key == a[mid]) {
                binaryIndex = mid;
                break;
            } else if (key > a[mid]) {
                high = mid - 1;    // larger values are to the LEFT
            } else {
                low = mid + 1;
            }
        }

        if (linearIndex == -1) {
            System.out.println("Not found");
        } else {
            System.out.println("Found at index " + linearIndex);
        }
        System.out.println("Linear search comparisons: " + linearCount);
        System.out.println("Binary search comparisons: " + binaryCount);
    }
}`,
        explanation: 'Two ideas combine. First, descending bubble sort is the ascending algorithm with the comparison flipped (< instead of >). Second, binary search must respect the direction: on a descending array a key GREATER than the middle lives in the LEFT half, so high = mid − 1 (the exact reverse of the ascending logic). The comparison counters measure both algorithms identically — binary should win decisively (≤ ~5 vs up to 20), and both must report the same index or both report not-found.',
      },
    },
    {
      id: 'l5q6',
      title: 'Q6 — Pascal Triangle',
      statement: 'Create a Pascal Triangle in a square matrix. Accept an integer n from the user and build the triangle with it.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Pascal\'s rule: each interior value is the **sum of the two values above it** — `t[i][j] = t[i-1][j-1] + t[i-1][j]`. Edges are all 1.' },
        { level: 2, label: 'Approach', text: 'Build row by row: for each row i, set `t[i][0] = 1` and `t[i][i] = 1` (the edges); interior cells j = 1..i−1 get the sum of the two above. Display only up to column i (a triangle, not the full square).' },
        { level: 3, label: 'Architecture', text: 'The square matrix stores it, but only the lower-left triangle is meaningful — row i has i+1 values. The display loop bound is `c <= r`, not `c < n`. The recurrence needs the row ABOVE already computed, so the build loop must go top-down; rows 0 and 1 are pure edges.' },
        { level: 4, label: 'Skeleton', text: 'int[][] t = new int[n][n];\nfor (int i = 0; i < n; i++) {\n    t[i][0] = 1;\n    t[i][i] = 1;\n    for (int j = 1; j < i; j++)\n        t[i][j] = t[i-1][j-1] + t[i-1][j];\n}\nfor (int r = 0; r < n; r++) {\n    for (int c = 0; c <= r; c++)\n        System.out.print(t[r][c] + " ");\n    System.out.println();\n}' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class PascalTriangle {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter n: ");
        int n = in.nextInt();

        int[][] t = new int[n][n];

        for (int i = 0; i < n; i++) {
            t[i][0] = 1;              // left edge
            t[i][i] = 1;              // right edge
            for (int j = 1; j < i; j++) {
                t[i][j] = t[i-1][j-1] + t[i-1][j];   // Pascal's rule
            }
        }

        for (int r = 0; r < n; r++) {
            for (int c = 0; c <= r; c++) {
                System.out.print(t[r][c] + " ");
            }
            System.out.println();
        }
    }
}`,
        explanation: 'Row i is computed before row i+1 because the recurrence reads the row above. Edges are pinned to 1 before the interior loop; the interior loop `j = 1..i−1` is empty for rows 0 and 1 (all edge). The display bound `c <= r` prints only the meaningful triangle of the square matrix — 1 / 1 1 / 1 2 1 / 1 3 3 1...',
      },
    },
  ],
};
