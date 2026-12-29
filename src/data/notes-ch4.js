// Study notes — Chapter 4: Flow of Control (Repetition), week 4
export const week4 = {
  id: 'week4',
  week: 4,
  title: 'Flow of Control — Repetition',
  subtitle: 'Loops: while, do-while and for, plus break, continue, labels — and the three loop bugs every programmer writes once.',
  chapters: [
    {
      id: 'ch4',
      title: 'Flow of Control (Repetition)',
      topics: [
        // ---------- while ----------
        {
          id: 'ch4-while',
          title: 'while & do-while',
          goal: 'Repeat a block while a condition holds — and know the one situation where do-while is the right choice.',
          blocks: [
            { t: 'p', text: 'A **repetition flow** repeats an action while some condition remains true. Java offers three loop statements: `while`, `do-while` and `for`.' },
            { t: 'callout', kind: 'key', title: 'Two families of loop', text: '**Count-controlled** — repeats a fixed number of times (sum 1 to 10). **Sentinel-controlled** — repeats until a special "stop" value appears (read numbers until a negative one arrives). The condition strategy differs; the statements are the same.' },
            { t: 'h', text: 'while — check first, run maybe' },
            { t: 'code', caption: 'Count-controlled while', code:
`int number = 1, sum = 0;
while (number <= 10) {
    sum += number;
    number++;
}` },
            { t: 'code', caption: 'Sentinel-controlled while', code:
`boolean status = true;
while (status) {
    number = k.nextInt();
    if (number < 0)
        status = false;   // sentinel found — condition goes false
}` },
            { t: 'p', text: 'The condition is tested **before** each pass. If it is false from the start, the body never runs at all.' },
            { t: 'h', text: 'do-while — run first, check after' },
            { t: 'code', caption: 'do-while shape (note the semicolon!)', code:
`int number = 1, sum = 0;
do {
    sum += number;
    number++;
} while (number <= 10);` },
            { t: 'callout', kind: 'key', title: 'The one difference', text: 'A `do-while` body **always executes at least once** — the condition is checked after the body. Use it when the work must happen at least one time (e.g. read input, then validate).' },
            { t: 'callout', kind: 'warning', title: 'Missing semicolon', text: 'The `while (...)` of a do-while ends with a **semicolon**: `} while (number <= 10);` — omitting it is a compile error.' },
            { t: 'quiz', quizId: 'quiz-ch4-while', title: 'Pop Quiz — while & do-while', questions: [
              { type: 'output', prompt: 'What is sum after this loop?',
                code: 'int number = 1, sum = 0;\nwhile (number <= 10) {\n    sum += number;\n    number++;\n}',
                options: ['10', '45', '55', 'infinite loop'],
                answer: 2, explain: 'The loop adds 1+2+…+10 = 55. (1..10 sums to 55, not 45 — 45 is 1..9, a classic off-by-one mix-up.)' },
              { type: 'output', prompt: 'How many times does the body run?',
                code: 'int x = 100;\nwhile (x < 10) {\n    System.out.println(x);\n    x++;\n}',
                options: ['10 times', 'Once', 'Zero times', 'Forever'],
                answer: 2, explain: 'while checks before running: 100 < 10 is false immediately, so the body never executes.' },
              { type: 'output', prompt: 'How many times does the body run?',
                code: 'int x = 100;\ndo {\n    System.out.println(x);\n    x++;\n} while (x < 10);',
                options: ['Zero times', 'Once', '10 times', 'Forever'],
                answer: 1, explain: 'do-while runs the body first — it prints 100 once — then checks 101 < 10, false, and exits. This is exactly the guaranteed-once behaviour.' },
              { type: 'mcq', prompt: 'What belongs at the end of every do-while?',
                options: ['A closing brace only', 'A semicolon after the while condition', 'A break statement', 'Nothing special'],
                answer: 1, explain: '`} while (condition);` — the trailing semicolon is required and forgetting it is a compile error.' },
              { type: 'mcq', prompt: 'A program must keep reading exam marks until the user enters −1. Which loop family fits?',
                options: ['Count-controlled', 'Sentinel-controlled', 'Either equally', 'No loop can do this'],
                answer: 1, explain: '−1 is the sentinel value — the loop repeats until it appears, with no fixed count known in advance.' },
            ]},
          ],
        },
        // ---------- for ----------
        {
          id: 'ch4-for',
          title: 'for Loops',
          goal: 'Compress count-controlled loops into the for header, and trace exactly when each part runs.',
          blocks: [
            { t: 'p', text: 'A **for statement** is built for count-controlled loops. Its header gathers the three things every counting loop needs in one line:' },
            { t: 'code', caption: 'The three parts', code:
`for (initialization; condition; update) {
    statement1;
    statement2;
}

for (int num = 1; num <= 5; num++)
    System.out.println("Counter is " + num);

for (int i = 10; i > 0; i--) {   // counts DOWN
    sum += i;
    counter++;
}` },
            { t: 'table', head: ['Part', 'When it runs'], rows: [
              ['`initialization` (`int num = 1`)', 'once, before the loop starts'],
              ['`condition` (`num <= 5`)', 'before every pass — false stops the loop'],
              ['`update` (`num++`)', 'after each pass, before the next condition check'],
            ]},
            { t: 'callout', kind: 'key', title: 'Trace order: init → check → body → update → check → …', text: 'The update runs **after** the body, not before it. In `for (int i = 1; i <= 3; i++)`, the body sees i = 1, 2, 3 — never 4.' },
            { t: 'callout', kind: 'tip', title: 'while vs for', text: 'Any for can be rewritten as a while. Choose for when the repetition count is known or stepped in equal increments; choose while for sentinel loops where the stopping event is data-driven.' },
            { t: 'h', text: 'Nested loops — rows and columns' },
            { t: 'code', caption: 'The inner loop restarts for every row', code:
`for (int row = 1; row <= 3; row++) {
    for (int col = 1; col <= 4; col++) {
        System.out.print("* ");
    }
    System.out.println();   // ends the row after the inner loop
}
// Prints 3 rows of 4 stars — the inner body runs 3 × 4 = 12 times` },
            { t: 'callout', kind: 'key', title: 'How to trace nested loops', text: 'The outer body executes once per row; for each row, `col` restarts at 1 and the inner loop completes **fully** before the outer advances. The row value stays fixed while the inner loop runs.' },
            { t: 'callout', kind: 'warning', title: 'Scope of the loop variable', text: 'A variable declared in the for header (`int i`) is **local to the loop** — it does not exist after the loop ends. Similarly, a variable declared inside the loop body is invisible to the loop condition: declare it **before** the loop if the condition needs it.' },
            { t: 'quiz', quizId: 'quiz-ch4-for', title: 'Pop Quiz — for', questions: [
              { type: 'output', prompt: 'What does this print?',
                code: 'for (int num = 1; num <= 5; num++)\n    System.out.println(num);',
                options: ['1 2 3 4', '1 2 3 4 5', '0 1 2 3 4 5', '5'],
                answer: 1, explain: 'Starts at 1, condition checked before each pass, update after the body: prints 1 through 5, then num becomes 6 and 6 <= 5 is false.' },
              { type: 'output', prompt: 'What does this print?',
                code: 'int sum = 0;\nfor (int i = 10; i > 0; i--)\n    sum += i;\nSystem.out.println(sum);',
                options: ['55', '45', '10', '0'],
                answer: 0, explain: 'The loop counts down from 10 to 1, summing all of them: 10+9+…+1 = 55. Direction does not change the set of values visited.' },
              { type: 'mcq', prompt: 'In `for (int i = 0; i < n; i++)`, when does `i++` run?',
                options: ['Before each body pass', 'After each body pass, before the next condition check', 'Only once at the end', 'When the condition is false'],
                answer: 1, explain: 'Execution order is init → check → body → update → check. The update runs after the body has used the current value.' },
              { type: 'output', prompt: 'What does this print?',
                code: 'for (int i = 1; i <= 3; ++i)\n    System.out.print(i + " ");',
                options: ['1 2 3', '2 3 4', '1 2 3 4', '0 1 2 3'],
                answer: 0, explain: '++i vs i++ makes no difference here — the update expression\'s value is discarded, only its side effect (add 1) matters.' },
              { type: 'error', prompt: 'This loop should print 5 lines but runs forever. Why?',
                code: 'for (int i = 1; i <= 5; i--)\n    System.out.println(i);',
                options: ['The condition is wrong', 'The update goes the wrong way — i decreases away from 5', 'int is the wrong type', 'Missing braces'],
                answer: 1, explain: 'i starts at 1 and i-- makes it 0, −1, −2… moving away from the limit. i <= 5 stays true forever — the "counter going the wrong way" infinite loop from the lecture\'s common errors.' },
            ]},
          ],
        },
        // ---------- break continue label ----------
        {
          id: 'ch4-jumps',
          title: 'break, continue & Labels',
          goal: 'Escape a loop early with break, skip one pass with continue, and target an outer loop with a label.',
          blocks: [
            { t: 'h', text: 'break — end the loop now' },
            { t: 'code', caption: 'break exits the nearest enclosing loop', code:
`for (count = 1; count <= 10; count++) {
    if (count == 5)
        break;          // loop ends here, count == 5
    sum += count;       // sums 1+2+3+4 only
}` },
            { t: 'h', text: 'continue — skip to the next pass' },
            { t: 'code', caption: 'continue jumps to the update/condition', code:
`for (int count = 1; count <= 10; count++) {
    if (count == 5)
        continue;       // skip the rest of THIS pass
    sum += count;       // sums 1..10 except 5
}` },
            { t: 'callout', kind: 'key', title: 'break vs continue', text: '`break` ends the **whole loop**. `continue` ends only the **current iteration** — the loop itself keeps going. Both act on the *nearest enclosing* loop.' },
            { t: 'h', text: 'Labels — steering break/continue at an outer loop' },
            { t: 'code', caption: 'break with a label', code:
`stop: {                                        // label statement
    for (int row = 1; row <= 10; row++) {
        for (int column = 1; column <= 5; column++) {
            if (row == 5)
                break stop;                     // exits BOTH loops
            counter++;
        }
    }
}` },
            { t: 'p', text: 'Inside nested loops, a plain `break` would only leave the inner loop. Labeling the outer structure (`stop:`) and writing `break stop;` jumps out of everything the label marks.' },
            { t: 'h', text: 'Common loop errors' },
            { t: 'list', items: [
              '**Off-by-one error** — the loop runs once too many or once too few. Check the condition and the initial value: `i <= n` vs `i < n`.',
              '**Infinite counting loop** — the counter never changes, moves in the wrong direction, or `i = i++` leaves i **unchanged** (the old value is assigned back). Use `i++` alone.',
              '**Infinite sentinel loop** — the new data is never read at the end of the body, so the sentinel is never seen. Make sure input happens inside the loop.',
              '**Stray semicolon** — `for (...);` makes the loop body **empty**; the block after it runs once, unconditionally.',
              '**continue in a while loop** — if the update sits after `continue`, it is skipped and the loop freezes. A for loop is immune: its update in the header always runs.',
            ]},
            { t: 'quiz', quizId: 'quiz-ch4-jumps', title: 'Pop Quiz — break, continue & Labels', questions: [
              { type: 'output', prompt: 'What is sum after this loop?',
                code: 'int sum = 0;\nfor (int count = 1; count <= 10; count++) {\n    if (count == 5)\n        break;\n    sum += count;\n}',
                options: ['15', '10', '50', '40'],
                answer: 1,
                explain: 'break fires when count == 5, before the sum line runs for that pass. Only 1+2+3+4 are added, so sum = 10. (15 would mean including 5 — but the sum statement is skipped that pass.)' },
              { type: 'output', prompt: 'What is sum after this loop?',
                code: 'int sum = 0;\nfor (int count = 1; count <= 10; count++) {\n    if (count == 5)\n        continue;\n    sum += count;\n}',
                options: ['50', '45', '49', '40'],
                answer: 0, explain: 'continue skips only the pass where count == 5, so the sum is 1..10 minus 5: 55 − 5 = 50.' },
              { type: 'mcq', prompt: 'In a nested loop, a plain `break` (no label) exits…',
                options: ['Both loops', 'The inner (nearest enclosing) loop only', 'The outer loop only', 'The program'],
                answer: 1, explain: 'break always targets the nearest enclosing loop. To leave both loops at once, label the outer one and `break label;`.' },
              { type: 'error', prompt: 'This sentinel loop never ends. Why?',
                code: 'int n = k.nextInt();\nwhile (n >= 0) {\n    sum += n;\n    // no input here\n}',
                options: [
                  'n is never re-read inside the loop, so it never changes',
                  'The condition should use do-while',
                  'sum overflows',
                  'Nothing is wrong',
                ],
                answer: 0, explain: 'The body must read the NEXT value near its end — without `n = k.nextInt();` inside the loop, the same n is tested forever. That is the "infinite sentinel loop" from the lecture.' },
              { type: 'mcq', prompt: 'A loop should visit 1..n inclusive but uses `for (int i = 1; i < n; i++)`. What is this bug called?',
                options: ['Infinite loop', 'Off-by-one error', 'Sentinel error', 'Fall-through'],
                answer: 1, explain: 'The loop stops at n−1 — one pass too few. Off-by-one errors are fixed by checking the condition (and the initial value) against the intended range.' },
            ]},
          ],
        },
      ],
    },
  ],
};
