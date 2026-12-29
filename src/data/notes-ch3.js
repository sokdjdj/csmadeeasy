// Study notes — Chapter 3: Flow of Control (Selection), week 3
export const week3 = {
  id: 'week3',
  week: 3,
  title: 'Flow of Control — Selection',
  subtitle: 'Teaching programs to decide: conditions, if/else ladders, switch, and the traps that catch everyone.',
  chapters: [
    {
      id: 'ch3',
      title: 'Flow of Control (Selection)',
      topics: [
        // ---------- conditions ----------
        {
          id: 'ch3-conditions',
          title: 'Boolean Conditions: Relational & Logical Operators',
          goal: 'Build the boolean expressions that every decision in Java is driven by.',
          blocks: [
            { t: 'p', text: 'Programs need three kinds of flow: **sequence** (statements run one after another), **selection** (choose between paths), and **repetition** (repeat while a condition holds). Selection and repetition are both controlled by a **boolean expression** — something that evaluates to true or false.' },
            { t: 'h', text: 'Relational operators — compare two values' },
            { t: 'table', head: ['Operator', 'Meaning', 'Example'], rows: [
              ['`==`', 'equal', '`a == b`'],
              ['`!=`', 'not equal', '`c != d`'],
              ['`>`  / `>=`', 'greater than (or equal)', '`x > y`, `x >= y`'],
              ['`<`  / `<=`', 'less than (or equal)', '`a < b`, `a <= b`'],
            ]},
            { t: 'h', text: 'Logical operators — combine conditions' },
            { t: 'table', head: ['Operator', 'Meaning', 'Truth rule'], rows: [
              ['`&&`', 'AND', 'true only when **both** sides are true'],
              ['`||`', 'OR', 'true when **at least one** side is true'],
              ['`!`', 'NOT', 'flips the value — `!false` is true'],
            ]},
            { t: 'callout', kind: 'key', title: 'The mental model', text: 'When a decision needs **more than one constraint** at once ("age ≥ 18 **and** a citizen"), logical operators glue the individual comparisons together: `age >= 18 && isCitizen`.' },
            { t: 'h', text: 'Short-circuit evaluation' },
            { t: 'p', text: 'Java evaluates only what it needs: with `&&`, if the **left** side is false the right side is **skipped** (the AND is already doomed); with `||`, if the left side is true the right side is skipped. Order a safety check **before** the operation it protects:' },
            { t: 'code', caption: 'Avoiding division by zero', code:
`int n = 12, divisor = 0;
boolean divides = divisor != 0 && n % divisor == 0;
// false — the risky n % divisor is never evaluated` },
            { t: 'callout', kind: 'tip', title: 'Truth table worth memorising', text: '`&&` has higher precedence than `||` — use parentheses to show intent. `!true` is false, `!false` is true. For Booleans, `&` and `|` evaluate both sides — prefer `&&`/`||`.' },
            { t: 'callout', kind: 'warning', title: 'Java is not English', text: 'Chained comparisons like `0 <= mark <= 100` are **invalid syntax** — Java evaluates left to right, producing a boolean compared to a number. Write `mark >= 0 && mark <= 100`. And `and`/`or` are not operators: they must be `&&`/`||`.' },
            { t: 'quiz', quizId: 'quiz-ch3-conditions', title: 'Pop Quiz — Conditions', questions: [
              { type: 'mcq', prompt: 'Which expression correctly checks that mark is between 0 and 100 inclusive?',
                options: ['`0 <= mark <= 100`', '`mark >= 0 && mark <= 100`', '`mark >= 0 || mark <= 100`', '`mark > 0 and mark < 100`'],
                answer: 1, explain: 'Chained comparison is invalid syntax in Java, and `and` is not a Java operator. Combine the two checks with `&&`. Note the `||` version is wrong logically too — almost every mark passes it.' },
              { type: 'mcq', prompt: 'What is the value of `(5 > 3) && (2 > 7)`?',
                options: ['true', 'false', 'compile error', '5'],
                answer: 1, explain: '`&&` needs BOTH sides true. 5 > 3 is true but 2 > 7 is false, so the AND is false.' },
              { type: 'mcq', prompt: 'What is the value of `(5 > 3) || (2 > 7)`?',
                options: ['true', 'false', 'compile error', 'undetermined'],
                answer: 0, explain: '`||` is true when at least one side is true — 5 > 3 already settles it. Only false||false is false.' },
              { type: 'output', prompt: 'What does this print?',
                code: 'boolean b = !(4 < 1);\nSystem.out.println(b);',
                options: ['true', 'false', 'compile error', '4'],
                answer: 0, explain: '4 < 1 is false; `!` flips it to true.' },
              { type: 'error', prompt: 'Spot the error:',
                code: 'if (age > 21 and mark > 80)\n    System.out.println("Eligible");',
                options: ['`and` is not a Java operator — use `&&`', 'The if has no braces', 'age must be a double', 'Nothing is wrong'],
                answer: 0, explain: 'Java\'s AND is `&&`. `and` reads like English but is not an operator — the compiler rejects it.' },
            ]},
          ],
        },
        // ---------- if / if-else / multiway ----------
        {
          id: 'ch3-if',
          title: 'if, if-else & Multiway if-else',
          goal: 'Implement decisions with if, choose between two paths with if-else, and build a ladder of alternatives.',
          blocks: [
            { t: 'p', text: 'An **if statement** has a condition and a body. Condition true → body runs. Condition false → body skipped, program continues below.' },
            { t: 'code', caption: 'if and if-else', code:
`if (number > 0)
    System.out.println("The number is positive");

if (myScore > yourScore)
    System.out.println("I Win!");
else
    System.out.println("You Win!");` },
            { t: 'callout', kind: 'key', title: 'Braces change what the if owns', text: 'Without braces, an `if` controls **exactly one statement**. With `{ }`, it controls the whole block. A second statement after an unbraced if always runs — regardless of the condition.' },
            { t: 'code', caption: 'The brace trap', code:
`if (x > y)
    System.out.println("x is greater than y");
    System.out.println("This line runs no matter what");  // NOT inside the if!

if (x > y) {
    System.out.println("x is greater than y");
    System.out.println("Both lines are now guarded");     // both inside
}` },
            { t: 'h', text: 'Multiway if-else — a ladder of checks' },
            { t: 'code', caption: 'Checked top to bottom; first true wins', code:
`int time = 16;
if (time < 12)
    System.out.println("Good morning.");      // 16 < 12? no
else if (time < 18)
    System.out.println("Good day.");          // 16 < 18? yes — printed
else
    System.out.println("Good evening.");      // never reached` },
            { t: 'p', text: 'Read it as a **waterfall**: conditions are tested top to bottom, the first true one wins, and everything below is skipped. Independent `if` statements (not chained by else) can each fire — a chain fires exactly one branch.' },
            { t: 'callout', kind: 'tip', title: 'Order thresholds high-to-low', text: 'For grade classification, test `mark >= 80` before `mark >= 50` — the broad check first would swallow every high mark. Validate input (`mark < 0 || mark > 100`) before classifying.' },
            { t: 'h', text: 'Nested if & the dangling else' },
            { t: 'code', caption: 'A decision inside a decision', code:
`if (age >= 18) {
    if (hasTicket) {
        System.out.println("Enter");
    } else {
        System.out.println("Ticket required");
    }
} else {
    System.out.println("Too young");
}` },
            { t: 'callout', kind: 'warning', title: 'else belongs to the nearest unmatched if', text: 'Without braces, an `else` pairs with the **closest** un-elsed `if` — which is rarely the one you meant. Braces make the intended relationship explicit.' },
            { t: 'h', text: 'Logic errors that compile' },
            { t: 'code', caption: 'Two silent traps', code:
`int mark = 20;
if (mark >= 50);
    System.out.println("Pass");
// ALWAYS prints Pass — the semicolon IS the if body!

boolean ready = false;
if (ready = true) {          // assigns true, then tests it
    System.out.println("Go");
}
// Test a boolean variable with: if (ready)` },
            { t: 'h', text: 'String comparison — the classic exam trap' },
            { t: 'callout', kind: 'warning', title: 'Never use == on Strings', text: '`==` compares **references** (same object?), not text. Use `s1.equals(s2)` (exact match) or `s1.equalsIgnoreCase(s2)` (case-insensitive).' },
            { t: 'code', caption: 'Comparing strings properly', code:
`if (s1.equals(s2))
    System.out.println("They are equal strings.");
else
    System.out.println("They are not equal strings.");` },
            { t: 'h', text: 'Alphabetical order — compareTo' },
            { t: 'p', text: '`s1.compareTo(s2)` uses lexicographic (ASCII) ordering: **negative** if s1 comes before s2, **positive** if after, **zero** if equal. `compareToIgnoreCase` ignores case.' },
            { t: 'quiz', quizId: 'quiz-ch3-if', title: 'Pop Quiz — if & if-else', questions: [
              { type: 'output', prompt: 'What does this print?',
                code: 'int time = 19;\nif (time < 12)\n    System.out.println("Good morning.");\nelse if (time < 18)\n    System.out.println("Good day.");\nelse\n    System.out.println("Good evening.");',
                options: ['Good morning.', 'Good day.', 'Good evening.', 'Nothing'],
                answer: 2, explain: '19 fails both time < 12 and time < 18, so the final else runs: "Good evening."' },
              { type: 'output', prompt: 'What does this print?',
                code: 'int x = 20, y = 18;\nif (x > y)\n    System.out.println("A");\n    System.out.println("B");',
                options: ['A only', 'B only', 'A then B', 'Nothing'],
                answer: 2, explain: 'The unbraced if owns only the first println; "B" is a separate statement that always runs. So A prints (condition true) and B prints unconditionally.' },
              { type: 'mcq', prompt: 'How should two String variables s1 and s2 be tested for equal text?',
                options: ['`s1 == s2`', '`s1.equals(s2)`', '`s1.compareTo(s2) == 0` works too', 'Both equals and compareTo==0 are correct'],
                answer: 3, explain: '`==` compares references and is wrong for text. `equals` is the idiomatic test; `compareTo` returning 0 also means equal content — the lecture shows both.' },
              { type: 'output', prompt: 'What does this print?',
                code: 'String a = "Ali", b = "Abu";\nint r = a.compareTo(b);\nSystem.out.println(r > 0 ? "a after b" : "a before b");',
                options: ['a after b', 'a before b', 'compile error', 'zero'],
                answer: 0, explain: 'Lexicographically "Ali" > "Abu" (l comes after b at index 1), so compareTo returns positive — a comes after b.' },
              { type: 'error', prompt: 'Spot the error:',
                code: "if (choice = 'Q')\n    System.out.println(\"Quit\");",
                options: ['`=` assigns instead of comparing — use `==`', 'char cannot be compared', 'Missing else', 'Nothing is wrong'],
                answer: 0, explain: 'A single `=` assigns Q to choice, and the result is a char — not a boolean — so the if condition is a type error. The comparison operator is `==`.' },
            ]},
          ],
        },
        // ---------- switch & ternary ----------
        {
          id: 'ch3-switch',
          title: 'switch & the Ternary Operator',
          goal: 'Use switch for multiway branching on one value, respect break, and compress tiny if-else into ?: form.',
          blocks: [
            { t: 'p', text: 'A **switch** tests one variable against a list of case values — a cleaner alternative to a multiway if-else when comparing the same variable against constants.' },
            { t: 'code', caption: 'switch with break', code:
`switch (number) {
    case 1:
        System.out.println("Satu");
        break;
    case 2:
        System.out.println("Dua");
        break;
    case 3:
        System.out.println("Tiga");
        break;
    default:
        System.out.println("This program accepts 1 to 3 only");
}` },
            { t: 'callout', kind: 'key', title: 'break is not decoration', text: 'Without `break`, execution **falls through** into the next case — case 1 with no break prints "Satu" **and** "Dua". Fall-through is the single most common switch bug.' },
            { t: 'p', text: '`default` runs when no case matches — the switch\'s "else".' },
            { t: 'h', text: 'Ternary operator — a two-branch expression' },
            { t: 'code', caption: 'condition ? valueIfTrue : valueIfFalse', code:
`// absolute value in one line
y = x >= 0 ? x : -x;` },
            { t: 'p', text: 'If the condition is true the first value is used; otherwise the second. The ternary operator is an **expression** — it produces a value, so it can sit inside an assignment or a print statement where an if-else cannot.' },
            { t: 'quiz', quizId: 'quiz-ch3-switch', title: 'Pop Quiz — switch & Ternary', questions: [
              { type: 'output', prompt: 'What does this print?',
                code: 'int n = 1;\nswitch (n) {\n    case 1:\n        System.out.println("One");\n    case 2:\n        System.out.println("Two");\n        break;\n    default:\n        System.out.println("Other");\n}',
                options: ['One only', 'One then Two', 'Two only', 'One, Two, Other'],
                answer: 1, explain: 'Case 1 matches and prints "One", but has no break — execution falls through into case 2 and prints "Two" before its break stops the switch.' },
              { type: 'output', prompt: 'What does this print?',
                code: 'int day = 4;\nswitch (day) {\n    case 6:\n        System.out.println("Saturday");\n        break;\n    case 7:\n        System.out.println("Sunday");\n        break;\n    default:\n        System.out.println("Looking forward to the Weekend");\n}',
                options: ['Saturday', 'Sunday', 'Looking forward to the Weekend', 'Nothing'],
                answer: 2, explain: 'Day 4 matches no case, so default runs.' },
              { type: 'output', prompt: 'What is the value of y?',
                code: 'int x = -3;\nint y = x >= 0 ? x : -x;',
                options: ['-3', '3', '0', 'compile error'],
                answer: 1, explain: 'x >= 0 is false, so the second value -x is used: -(-3) = 3 — the absolute value.' },
              { type: 'mcq', prompt: 'When is switch a better fit than a multiway if-else?',
                options: [
                  'When testing one variable against several constant values',
                  'When testing ranges like score >= 80',
                  'When combining several conditions with &&',
                  'switch is always better',
                ],
                answer: 0, explain: 'switch shines for one value vs a list of constants (menu choices, day codes). Ranges and compound conditions belong to if-else ladders.' },
              { type: 'truefalse', prompt: 'The ternary operator can be used inside a println call, but an if-else statement cannot.',
                options: ['True', 'False'],
                answer: 0, explain: 'The ternary operator is an expression producing a value; a statement-based if-else cannot be embedded in another expression.' },
            ]},
          ],
        },
      ],
    },
  ],
};
