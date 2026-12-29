// Tutorial Guide — Tutorial 3, Tutorial 4, Lab 3, Lab 4 (WIX1002, Chapters 3-4)

export const tutorial3 = {
  id: 'tutorial3',
  title: 'Tutorial 3 — Selection',
  subtitle: 'Statement drills, error corrections, dangling-else tracing, and the biggest-of-three.',
  questions: [
    {
      id: 't3q1',
      title: 'Q1 — Selection statements drill',
      statement: 'a. Determine whether 3×8 = 27. b. Determine whether an input integer is odd or even. c. Determine whether a character is a capital letter. d. Display two strings in alphabetical order ignoring case. e. A switch displaying Sunday…Saturday for input 0…6.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Each sub-item needs a **condition** first: equality (3*8==27), remainder (n%2), character range (c >= \'A\' && c <= \'Z\'), compareToIgnoreCase, and a switch on the day number.' },
        { level: 2, label: 'Approach', text: '(a) if (3*8 == 27) — false, so print "not equal". (b) `n % 2 == 0` → even, else odd — works for negatives too. (c) capitals span \'A\' (65) to \'Z\' (90). (d) sign of compareToIgnoreCase decides the print order. (e) seven cases 0–6 plus a default.' },
        { level: 3, label: 'Architecture', text: 'All five are pure selection — no loops. The % 2 == 0 test classifies any int (including negatives and 0). The capital test uses the UTF-16 ordering: anything between \'A\' and \'Z\' inclusive is a capital. For (d) remember strings print with original spelling — the comparison only decides ORDER. The switch needs break after every case.' },
        { level: 4, label: 'Skeleton', text: '(a) if (3 * 8 == 27) System.out.println("Equal");\n    else System.out.println("Not equal");\n(b) if (num % 2 == 0) System.out.println("Even");\n    else System.out.println("Odd");\n(c) if (c >= \'A\' && c <= \'Z\') System.out.println("Capital");\n(d) if (s1.compareToIgnoreCase(s2) <= 0)\n        System.out.println(s1 + " " + s2);\n    else System.out.println(s2 + " " + s1);\n(e) switch (day) { case 0: ... break; ... default: }' },
      ],
      answer: {
        code:
`// (a) 3 x 8 = 27 ?
if (3 * 8 == 27)
    System.out.println("Equal");
else
    System.out.println("Not equal");

// (b) odd or even
if (num % 2 == 0)
    System.out.println("Even");
else
    System.out.println("Odd");

// (c) capital letter?
if (c >= 'A' && c <= 'Z')
    System.out.println("Capital letter");
else
    System.out.println("Not a capital letter");

// (d) alphabetical order ignoring case
if (s1.compareToIgnoreCase(s2) <= 0)
    System.out.println(s1 + " " + s2);
else
    System.out.println(s2 + " " + s1);

// (e) day number to day name
switch (day) {
    case 0: System.out.println("Sunday");    break;
    case 1: System.out.println("Monday");    break;
    case 2: System.out.println("Tuesday");   break;
    case 3: System.out.println("Wednesday"); break;
    case 4: System.out.println("Thursday");  break;
    case 5: System.out.println("Friday");    break;
    case 6: System.out.println("Saturday");  break;
    default: System.out.println("Invalid day");
}`,
        explanation: 'One selection pattern per sub-item: arithmetic equality, the parity remainder (valid for negatives and zero), a character-range test using the UTF-16 order, the compareToIgnoreCase sign convention (<= 0 means s1 comes first or they match), and a classic switch — every case closed with break, default for anything else.',
      },
    },
    {
      id: 't3q2',
      title: 'Q2 — Correct four broken ifs',
      statement: 'Correct the errors: (a) if (num1 = num2) …; (b) if (x > y > z) …; (c) if (s1==s2) … else (s1!=s2) …; (d) if x>0 or y>0; …',
      hints: [
        { level: 1, label: 'Nudge', text: 'Four classic diseases: **assignment instead of comparison**, **chained comparison**, **a condition on else**, and **missing parentheses + a non-existent operator**.' },
        { level: 2, label: 'Approach', text: '(a) = → ==. (b) split into x > y && y > z. (c) else takes NO condition — drop (s1!=s2), and use .equals not ==. (d) parenthesise the condition and write `||` (or, not "or").' },
        { level: 3, label: 'Architecture', text: 'Each fix maps to a rule: an if condition must be boolean (assignment of int is not); Java evaluates left to right so x > y > z means (x>y) > z — boolean vs int; else is unconditional by definition; and conditions must be fully parenthesised with Java\'s operators.' },
        { level: 4, label: 'Skeleton', text: '(a) if (num1 == num2)\n(b) if (x > y && y > z)\n(c) if (s1.equals(s2))\n        System.out.println("They are equal strings.");\n    else\n        System.out.println("They are not equal strings.");\n(d) if (x > 0 || y > 0)\n        System.out.println("Either x or y is positive");' },
      ],
      answer: {
        code:
`// (a) == compares; = assigns
if (num1 == num2)
    System.out.println("Number 1 is equal to number 2.");

// (b) two comparisons joined with &&
if (x > y && y > z)
    System.out.println("x is the largest number");

// (c) else has no condition; strings compare with equals
if (s1.equals(s2))
    System.out.println("They are equal strings.");
else
    System.out.println("They are not equal strings.");

// (d) parenthesised condition, || not "or"
if (x > 0 || y > 0)
    System.out.println("Either x or y is positive");`,
        explanation: 'The four errors are the lecture\'s "common errors" slide in the wild: = vs == (a compile error — int is not boolean); chained comparison (evaluates (x>y) as boolean then compares it to z); a condition attached to else (syntax error — else never takes one, and s1!=s2 would be redundant anyway); and unparenthesised conditions with English "or" instead of ||.',
      },
    },
    {
      id: 't3q3',
      title: 'Q3 — Trace the dangling else (x=9, y=10)',
      statement: 'Write the output of four nested-if fragments when x = 9 and y = 10. The only difference between them: braces.',
      hints: [
        { level: 1, label: 'Nudge', text: 'For each fragment decide **which if the else belongs to**. Without braces, else pairs with the nearest unmatched if — trace carefully, statement by statement.' },
        { level: 2, label: 'Approach', text: '(a) x<10 true, y>10 false → #####; then $$$$$ always. (b) both prints guarded: y<10 false → else prints ##### and $$$$$. (c) y<10 false → only the unguarded ##### inside the block. (d) x>10 false → the ENTIRE block (including its inner if-else) is skipped — no output at all.' },
        { level: 3, label: 'Architecture', text: 'Fragment (a) is the dangling else: the else binds to the INNER if (nearest unmatched), so "y > 10" false → #####; the last println is outside everything. In (b) braces make the outer if own an if-else, and $$$$$ lands INSIDE the inner else. (c) shows a mid-block unguarded statement — ##### runs whenever x<10, regardless of y. (d) is the trap: the outer if (x > 10) has NO else of its own — the $$$$$ belongs to the INNER if-else, nested INSIDE the outer block. x = 9 fails x > 10, so the entire block (inner if-else included) is skipped: NO output.' },
        { level: 4, label: 'Skeleton', text: '(a) ##### then $$$$$\n(b) ##### then $$$$$\n(c) #####\n(d) NO OUTPUT — the outer if fails, so its whole block is skipped\n// trace each against the brace structure!' },
      ],
      answer: {
        code:
`// (a)  output: #####  then  $$$$$
//   else binds to the INNER if (y > 10 false)
//   $$$$$ is outside both ifs — always prints

// (b)  output: #####  then  $$$$$
//   braces put both prints inside the inner else
//   (y < 10 false -> else block runs)

// (c)  output: #####
//   y < 10 false so the guarded ***** is skipped,
//   but ##### is unguarded inside the x<10 block

// (d)  NO OUTPUT
//   x > 10 is false (9 > 10 no), so the whole outer block
//   — inner if-else included — is skipped. There is no
//   else on the OUTER if: nothing prints at all.`,
        explanation: 'Same values, same operators — only the brace placement changes, and it changes the output. (a) is the textbook dangling else: the unbraced else claims the inner if, so the y comparison (false) triggers #####, while $$$$$ sits outside the if entirely. (b) forces the else to belong to the inner if WITH the $$$$$ inside its block. (c) demonstrates an unguarded statement inside a block — it runs on x<10 alone. (d) is the subtle one: the $$$$$ looks like an else of the outer if, but it actually belongs to the INNER if-else, which lives INSIDE the outer block — and x = 9 never enters that block, so nothing prints. The lesson: always brace, and read else pairing carefully.',
      },
    },
    {
      id: 't3q4',
      title: 'Q4 — Biggest of three integers',
      statement: 'Write Java statements using if to find the biggest number among three given integers.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Compare in pairs: if a beats b, the answer is the bigger of a and c — otherwise the bigger of b and c. A **nested** if does it.' },
        { level: 2, label: 'Approach', text: '`if (a >= b) { if (a >= c) biggest = a; else biggest = c; } else { if (b >= c) biggest = b; else biggest = c; }` — three comparisons in the worst case, always correct.' },
        { level: 3, label: 'Architecture', text: 'The tournament structure: the outer if decides which of a/b survives to the final, the inner if pits the survivor against c. Using >= (not >) makes ties resolve deterministically. An alternative is a chain `if (a>=b && a>=c) … else if (b>=a && b>=c) … else …` — same result, flat instead of nested.' },
        { level: 4, label: 'Skeleton', text: 'int biggest;\nif (a >= b) {\n    if (a >= c)\n        biggest = a;\n    else\n        biggest = c;\n} else {\n    if (b >= c)\n        biggest = b;\n    else\n        biggest = c;\n}' },
      ],
      answer: {
        code:
`int biggest;

if (a >= b) {
    if (a >= c) {
        biggest = a;
    } else {
        biggest = c;
    }
} else {
    if (b >= c) {
        biggest = b;
    } else {
        biggest = c;
    }
}

System.out.println("The biggest number is " + biggest);`,
        explanation: 'A two-round knockout: the outer if eliminates one of a or b, the inner if compares the survivor with c. Every path assigns biggest exactly once, and >= handles equal values gracefully. The flat chain version (a>=b && a>=c, else if b>=c, else c) is equally valid — choose one style and brace it.',
      },
    },
    {
      id: 't3q5',
      title: 'Q5 — Leap year',
      statement: 'Determine whether a year is a leap year: divisible by 4 but not by 100; however, also a leap year if divisible by 400.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Two rules, one OR: (÷4 AND not ÷100) OR (÷400). Careful — 1900 is divisible by 4 but NOT a leap year; 2000 is.' },
        { level: 2, label: 'Approach', text: '`boolean leap = (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0);` then print with a selection. Test: 2024 ✓, 1900 ✗ (÷100 blocks it), 2000 ✓ (÷400 saves it), 2023 ✗.' },
        { level: 3, label: 'Architecture', text: 'The parentheses group the non-century rule as one unit of the OR — without them && would still bind tighter, but the intent would be hidden. The century logic is the trap: ÷4 alone is NOT sufficient (1900), and ÷100 alone is not disqualifying if ÷400 holds (2000). One boolean, one if-else, no nesting.' },
        { level: 4, label: 'Skeleton', text: 'boolean leap = (year % 4 == 0 && year % 100 != 0)\n             || (year % 400 == 0);\nif (leap)\n    System.out.println("Leap year");\nelse\n    System.out.println("Not a leap year");' },
      ],
      answer: {
        code:
`int year = 2024;

boolean leap = (year % 4 == 0 && year % 100 != 0)
             || (year % 400 == 0);

if (leap) {
    System.out.println(year + " is a leap year");
} else {
    System.out.println(year + " is not a leap year");
}`,
        explanation: 'The boolean reads exactly as the rule is stated: "divisible by 4 but not 100, OR divisible by 400". 1900 fails (÷4 yes, ÷100 yes → first arm false; ÷400 no) — not a leap year. 2000 passes via the second arm. Computing the boolean first and printing with one if-else keeps the logic inspectable and testable.',
      },
    },
  ],
};

export const lab3 = {
  id: 'lab3',
  title: 'Lab 3 — Selection',
  subtitle: 'A calculator, dice, commission tiers, Cramer\'s rule and point-in-circle.',
  questions: [
    {
      id: 'l3q1',
      title: 'Q1 — Simple calculator',
      statement: 'Simulate a simple calculator: read two integers and a character. + prints the sum; − the difference; * the multiplication; / the quotient; % the remainder. Use String.charAt(0) to get the character.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Five exact operator choices — the **switch** chapter\'s signature use case. The input arrives as a String, so charAt(0) converts it to the selector char.' },
        { level: 2, label: 'Approach', text: 'Read a, b with nextInt, the operator with `in.next().charAt(0)`. switch on it with five cases and a default; each case prints its result and breaks. Consider guarding / against a zero divisor.' },
        { level: 3, label: 'Architecture', text: 'Input order (a, b, operator) then a switch that maps each exact character to one arithmetic. charAt(0) takes the first character of the typed token — "5" as an operator would simply hit default. break after every case prevents fall-through; default catches unknown operators.' },
        { level: 4, label: 'Skeleton', text: 'int a = in.nextInt();\nint b = in.nextInt();\nchar op = in.next().charAt(0);\nswitch (op) {\n    case \'+\': System.out.println(a + b); break;\n    case \'-\': System.out.println(a - b); break;\n    case \'*\': System.out.println(a * b); break;\n    case \'/\': System.out.println(a / b); break;\n    case \'%\': System.out.println(a % b); break;\n    default: System.out.println("Invalid operator");\n}' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class SimpleCalculator {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int a = in.nextInt();
        int b = in.nextInt();
        char op = in.next().charAt(0);

        switch (op) {
            case '+':
                System.out.println("Sum: " + (a + b));
                break;
            case '-':
                System.out.println("Difference: " + (a - b));
                break;
            case '*':
                System.out.println("Multiplication: " + (a * b));
                break;
            case '/':
                System.out.println("Quotient: " + (a / b));
                break;
            case '%':
                System.out.println("Remainder: " + (a % b));
                break;
            default:
                System.out.println("Invalid operator");
        }
    }
}`,
        explanation: 'The switch selects on the exact operator character extracted by charAt(0). Each case performs one operation and breaks — no fall-through. Integer division (a / b) truncates by design, matching the "quotient" wording; a production version would guard division by zero with a nested if, as the Chapter 3 homework calculator did.',
      },
    },
    {
      id: 'l3q2',
      title: 'Q2 — Random integer to word',
      statement: 'Generate a random integer within 0 to 5 and display the integer in word (e.g. 2 is two).',
      hints: [
        { level: 1, label: 'Nudge', text: 'Two steps: `nextInt(6)` gives 0–5, then a **switch** (or if-else ladder) maps each exact value to its word.' },
        { level: 2, label: 'Approach', text: '`int n = r.nextInt(6);` then switch (n) with six cases 0–5, each printing the word, break each. default is technically unreachable but good practice.' },
        { level: 3, label: 'Architecture', text: 'Exact small-value mapping is the switch\'s home turf. nextInt(6) covers exactly the six possible values (0 to 5 = 6 values, max one less than the argument). The chain of ifs would work identically — the switch communicates "one value, six exact outcomes" more clearly.' },
        { level: 4, label: 'Skeleton', text: 'Random r = new Random();\nint n = r.nextInt(6);\nswitch (n) {\n    case 0: System.out.println("zero"); break;\n    case 1: System.out.println("one"); break;\n    ...\n    case 5: System.out.println("five"); break;\n}' },
      ],
      answer: {
        code:
`import java.util.Random;

public class NumberToWord {
    public static void main(String[] args) {
        Random r = new Random();
        int n = r.nextInt(6);     // 0 to 5

        switch (n) {
            case 0: System.out.println("0 is zero");  break;
            case 1: System.out.println("1 is one");   break;
            case 2: System.out.println("2 is two");   break;
            case 3: System.out.println("3 is three"); break;
            case 4: System.out.println("4 is four");  break;
            case 5: System.out.println("5 is five");  break;
            default: System.out.println("Out of range");
        }
    }
}`,
        explanation: 'nextInt(6) yields exactly 0–5 (the argument counts the possible values). The switch maps each exact integer to its word — every case breaks, and the default documents the impossible branch. Random needs `import java.util.Random` per Chapter 2.',
      },
    },
    {
      id: 'l3q3',
      title: 'Q3 — Commission tiers',
      statement: 'Calculate total commission from sales volume: ≤100 → 5%; >100 and ≤500 → 7.5%; >500 and ≤1000 → 10%; >1000 → 12.5%. Display in two decimal places.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Four **ranges** — an else-if ladder, tested at the thresholds in one direction. Which direction keeps each condition simple?' },
        { level: 2, label: 'Approach', text: 'Ascending ladder: `if (sales <= 100) rate = 0.05; else if (sales <= 500) rate = 0.075; else if (sales <= 1000) rate = 0.10; else rate = 0.125;` — reaching the second test already implies sales > 100. Print rate * sales with `%.2f`.' },
        { level: 3, label: 'Architecture', text: 'The ladder trick: each else-if only needs the UPPER bound because the previous failed test already established the lower one. Store the rate as a double, compute commission = rate * sales once after the ladder, and format with printf — %.2f is the two-decimal requirement. (Ascending order here mirrors the brackets exactly; descending also works and matches the mark-classifier pattern.)' },
        { level: 4, label: 'Skeleton', text: 'double rate;\nif (sales <= 100)\n    rate = 0.05;\nelse if (sales <= 500)\n    rate = 0.075;\nelse if (sales <= 1000)\n    rate = 0.10;\nelse\n    rate = 0.125;\nSystem.out.printf("Commission: %.2f%n", rate * sales);' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class Commission {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter sales volume: ");
        double sales = in.nextDouble();

        double rate;
        if (sales <= 100) {
            rate = 0.05;
        } else if (sales <= 500) {
            rate = 0.075;
        } else if (sales <= 1000) {
            rate = 0.10;
        } else {
            rate = 0.125;
        }

        System.out.printf("Commission: %.2f%n", rate * sales);
    }
}`,
        explanation: 'The ascending ladder: reaching `sales <= 500` already proves sales > 100, so no lower bounds are needed. The rate is a double (7.5% is 0.075 — not representable exactly in cents), and the single printf at the end applies it: %.2f delivers the required two-decimal display.',
      },
    },
    {
      id: 'l3q4',
      title: 'Q4 — Two-player dice game',
      statement: 'A simple two-player dice game: each player rolls two dice and the player with the highest score wins.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Each player\'s score = two random dice **summed**. Then one comparison decides the winner — remember the three outcomes (P1, P2, tie).' },
        { level: 2, label: 'Approach', text: '`int p1 = r.nextInt(6) + 1 + r.nextInt(6) + 1;` — careful with precedence, better to sum into variables step by step. Same for p2. Then `if (p1 > p2) … else if (p2 > p1) … else tie`.' },
        { level: 3, label: 'Architecture', text: 'One die = nextInt(6) + 1 (range formula). Two dice per player, summed — but written as separate variables or clear parentheses, because `nextInt(6) + 1 + nextInt(6) + 1` groups correctly yet reads badly. The final selection needs THREE branches: a two-way if-else would misreport a tie as a win, exactly the multiway lesson from the notes.' },
        { level: 4, label: 'Skeleton', text: 'int d1 = r.nextInt(6) + 1, d2 = r.nextInt(6) + 1;\nint d3 = r.nextInt(6) + 1, d4 = r.nextInt(6) + 1;\nint p1 = d1 + d2, p2 = d3 + d4;\nSystem.out.println("Player 1: " + p1);\nSystem.out.println("Player 2: " + p2);\nif (p1 > p2) System.out.println("Player 1 wins!");\nelse if (p2 > p1) System.out.println("Player 2 wins!");\nelse System.out.println("It is a tie!");' },
      ],
      answer: {
        code:
`import java.util.Random;

public class DiceGame {
    public static void main(String[] args) {
        Random r = new Random();

        int d1 = r.nextInt(6) + 1;
        int d2 = r.nextInt(6) + 1;
        int p1 = d1 + d2;

        int d3 = r.nextInt(6) + 1;
        int d4 = r.nextInt(6) + 1;
        int p2 = d3 + d4;

        System.out.println("Player 1 rolls " + d1 + " and " + d2 + " = " + p1);
        System.out.println("Player 2 rolls " + d3 + " and " + d4 + " = " + p2);

        if (p1 > p2) {
            System.out.println("Player 1 wins!");
        } else if (p2 > p1) {
            System.out.println("Player 2 wins!");
        } else {
            System.out.println("It is a tie!");
        }
    }
}`,
        explanation: 'Each die uses the range formula nextInt(6) + 1 for 1–6. Sums are computed into named variables (clearer and safer than chaining the calls). The result needs all three branches — with a two-way if-else, equal totals (e.g. both rolling 7) would be misreported as a win; the tie branch is not optional.',
      },
    },
    {
      id: 'l3q5',
      title: 'Q5 — Cramer\'s rule',
      statement: 'Solve ax + by = e, cx + dy = f using Cramer\'s rule: x = (ed−bf)/(ad−bc), y = (af−ec)/(ad−bc). If ad−bc is 0, display "The equation has no solution".',
      hints: [
        { level: 1, label: 'Nudge', text: 'The formulas are given. The only decision: **check the denominator before dividing** — ad − bc equal to 0 means no solution (and would crash the division).' },
        { level: 2, label: 'Approach', text: 'Read six doubles a b c d e f. Compute `double det = a*d - b*c;`. If det == 0 print the message; else compute x and y by the formulas and print both.' },
        { level: 3, label: 'Architecture', text: 'Guard-then-compute: the validity check on det precedes any division, so the else branch can divide safely. All inputs are doubles (coefficients can be fractional). Print x and y separately with labels; if det is nonzero the formulas are pure arithmetic — no further decisions.' },
        { level: 4, label: 'Skeleton', text: 'double a = in.nextDouble(), b = in.nextDouble(), c = in.nextDouble();\ndouble d = in.nextDouble(), e = in.nextDouble(), f = in.nextDouble();\ndouble det = a*d - b*c;\nif (det == 0)\n    System.out.println("The equation has no solution");\nelse {\n    double x = (e*d - b*f) / det;\n    double y = (a*f - e*c) / det;\n    System.out.println("x = " + x);\n    System.out.println("y = " + y);\n}' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class Cramer {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        double a = in.nextDouble();
        double b = in.nextDouble();
        double c = in.nextDouble();
        double d = in.nextDouble();
        double e = in.nextDouble();
        double f = in.nextDouble();

        double det = a * d - b * c;

        if (det == 0) {
            System.out.println("The equation has no solution");
        } else {
            double x = (e * d - b * f) / det;
            double y = (a * f - e * c) / det;
            System.out.println("x = " + x);
            System.out.println("y = " + y);
        }
    }
}`,
        explanation: 'Cramer\'s rule with a guard: det = ad − bc is the denominator of both formulas, so computing and testing it FIRST turns a potential division-by-zero crash into the required message. The else branch divides with confidence. Six doubles in, two (or one message) out — one decision, zero loops.',
      },
    },
    {
      id: 'l3q6',
      title: 'Q6 — Point inside or outside a circle',
      statement: 'Ask for the radius of a circle and a coordinate point (x, y). Determine whether the point is inside or outside the circle centered at (0, 0).',
      hints: [
        { level: 1, label: 'Nudge', text: 'A point is inside when its **distance to the centre** is less than the radius. The distance formula involves a square root — but comparing **squared** distance to squared radius avoids it entirely.' },
        { level: 2, label: 'Approach', text: 'Read radius, x, y as doubles. Compute `double sqDist = x*x + y*y;` then `if (sqDist < radius*radius) inside; else if equal → ON the circle; else outside`. Or use Math.sqrt — the squared comparison is cleaner.' },
        { level: 3, label: 'Architecture', text: 'Geometry: distance from (0,0) to (x,y) is √(x²+y²) (Pythagoras). Comparing x²+y² < r² is equivalent and avoids both the sqrt and any precision worry. Note the THREE possible relations (<, ==, >) — the question asks inside/outside, but mentioning the boundary shows understanding. All doubles, since coordinates and radius are continuous quantities.' },
        { level: 4, label: 'Skeleton', text: 'double radius = in.nextDouble();\ndouble x = in.nextDouble(), y = in.nextDouble();\ndouble sqDist = x * x + y * y;\nif (sqDist < radius * radius)\n    System.out.println("The point is inside the circle");\nelse\n    System.out.println("The point is outside the circle");' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class PointInCircle {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter radius: ");
        double radius = in.nextDouble();
        System.out.print("Enter x and y: ");
        double x = in.nextDouble();
        double y = in.nextDouble();

        double sqDist = x * x + y * y;
        double sqRadius = radius * radius;

        if (sqDist < sqRadius) {
            System.out.println("The point is inside the circle");
        } else if (sqDist == sqRadius) {
            System.out.println("The point is on the circle");
        } else {
            System.out.println("The point is outside the circle");
        }
    }
}`,
        explanation: 'Pythagoras without the square root: comparing x² + y² against r² gives the same verdict as comparing distances. The middle branch (==) flags the boundary case — mathematically a point ON the circle is neither inside nor outside, and showing it demonstrates the full three-way relation. Doubles throughout for continuous coordinates.',
      },
    },
  ],
};

export const tutorial4 = {
  id: 'tutorial4',
  title: 'Tutorial 4 — Repetition',
  subtitle: 'Statement drills, loop error corrections, Fibonacci and string reversal.',
  questions: [
    {
      id: 't4q1',
      title: 'Q1 — Loop statement drills',
      statement: 'a. Find the largest integer n so that n³ is less than 2000. b. Display the squares of the first twelve integers from 1. c. Display a 4-by-5 matrix of random numbers 0–100. d. Compute the sum 1 to a given number. e. Compute 1/25 + 2/24 + 3/23 + … + 25/1 to two decimal places.',
      hints: [
        { level: 1, label: 'Nudge', text: '(a) a **search loop** — keep incrementing while the condition holds, and careful about the final value of n. (e) a loop where the numerator goes UP while the denominator goes DOWN — one loop variable, two expressions.' },
        { level: 2, label: 'Approach', text: '(a) `int n = 1; while (n*n*n < 2000) n++;` — after the loop, n is the first FAILURE, so n−1 is the answer (12³=1728 < 2000, 13³=2197 ≥ 2000 → 12). (b) for i 1..12 print i*i. (c) nested for 4 rows × 5 cols printing nextInt(101). (d) accumulator 1..n. (e) `for (int i = 1; i <= 25; i++) sum += (double) i / (26 - i);`' },
        { level: 3, label: 'Architecture', text: '(a) is the off-by-one lesson in miniature: loop-ends-when-condition-fails means the answer is n−1. (e) needs the cast — i/(26−i) in pure ints is integer division; one double operand fixes it. (c) is the nested pattern: outer rows, inner columns, println after the inner loop. Track (d) with an accumulator initialised to 0.' },
        { level: 4, label: 'Skeleton', text: '(a) int n = 1;\n    while (n * n * n < 2000)\n        n++;\n    System.out.println(n - 1);   // 12\n(b) for (int i = 1; i <= 12; i++)\n        System.out.println(i * i);\n(c) for (int r = 0; r < 4; r++) {\n        for (int c = 0; c < 5; c++)\n            System.out.print(g.nextInt(101) + " ");\n        System.out.println();\n    }\n(d) int sum = 0;\n    for (int i = 1; i <= n; i++)\n        sum += i;\n(e) double sum = 0;\n    for (int i = 1; i <= 25; i++)\n        sum += (double) i / (26 - i);\n    System.out.printf("%.2f%n", sum);' },
      ],
      answer: {
        code:
`// (a) largest n with n^3 < 2000
int n = 1;
while (n * n * n < 2000) {
    n++;
}
System.out.println("Largest n: " + (n - 1));   // 12

// (b) squares of 1..12
for (int i = 1; i <= 12; i++) {
    System.out.println(i + " squared is " + i * i);
}

// (c) 4-by-5 matrix of random 0-100
Random g = new Random();
for (int row = 0; row < 4; row++) {
    for (int col = 0; col < 5; col++) {
        System.out.print(g.nextInt(101) + "\\t");
    }
    System.out.println();
}

// (d) sum 1..n
int sum = 0;
for (int i = 1; i <= given; i++) {
    sum += i;
}
System.out.println(sum);

// (e) 1/25 + 2/24 + ... + 25/1
double series = 0;
for (int i = 1; i <= 25; i++) {
    series += (double) i / (26 - i);
}
System.out.printf("%.2f%n", series);`,
        explanation: 'Two traps worth naming. (a): the loop EXITS on the first failing n, so the answer is n−1 (12³ = 1728 passes, 13³ = 2197 fails). (e): numerator and denominator move oppositely — i up, (26 − i) down — and the cast to double is mandatory, otherwise integer division zeroes most terms. (c) prints a tab between columns and a newline after each row; (d) is the plain accumulator.',
      },
    },
    {
      id: 't4q2',
      title: 'Q2 — Correct four broken loops',
      statement: 'Correct the errors: (a) for (x = 10; x > 0; x++) counting UP; (b) do-while with two statements and no braces; (c) a for header with commas and a semicolon body; (d) a while that never updates i.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Each is a distinct loop disease: (a) **counter going the wrong way** — infinite. (b) more than one statement without braces. (c) for-header syntax with & instead of + and a semicolon body. (d) missing update → infinite.' },
        { level: 2, label: 'Approach', text: '(a) change x++ to x−−. (b) wrap the two body statements in braces. (c) for needs semicolons not commas: `for (x = 1, y = 20; x < y; x++, y -= 2)` — multiple initialisations/updates DO use commas, but the three sections stay semicolon-separated; also + not & in the println. (d) add i++ in the body.' },
        { level: 3, label: 'Architecture', text: '(a) is the "infinite counting loop" — the update must move TOWARD the false condition. (b) is the braces rule for multi-statement bodies (do-while especially: the while must follow the block\'s closing brace). (c) mixes up the punctuation of the for header — commas WITHIN a section, semicolons BETWEEN sections — and the & operator is bitwise AND, not concatenation. (d) is the "infinite sentinel loop" in counter form: the condition variable must change inside the body.' },
        { level: 4, label: 'Skeleton', text: '(a) for (x = 10; x > 0; x--)\n        sum += x;\n(b) do {\n        x += 2;\n        y += x;\n        System.out.println(x + " and " + y);\n    } while (x < 100);\n(c) for (x = 1, y = 20; x < y; x++, y -= 2)\n        System.out.println(x + " " + y);\n(d) i = 1;\n    while (i < 10) {\n        i++;\n        if (i == 10)\n            System.out.println("Program End");\n    }' },
      ],
      answer: {
        code:
`// (a) update toward the exit condition
for (x = 10; x > 0; x--) {
    sum += x;
}

// (b) braces group the two statements
do {
    x += 2;
    y += x;
    System.out.println(x + " and " + y);
} while (x < 100);

// (c) semicolons between header sections, commas within;
//     + concatenates, & does not
for (x = 1, y = 20; x < y; x++, y -= 2) {
    System.out.println(x + " " + y);
}

// (d) the loop variable must change
i = 1;
while (i < 10) {
    i++;                                 // the missing update
    if (i == 10) {
        System.out.println("Program End");
    }
}`,
        explanation: 'Four canonical loop bugs. (a) counting up away from x > 0 runs forever — the update must approach the false condition. (b) without braces, `do x += 2; while (x < 100);` owns only ONE statement and y += x plus the println run once, outside the loop. (c) the for header is (init; condition; update) — semicolons between the three, commas only for multiple items within one; and & is bitwise, + is the concatenator. (d) no update means the condition never changes: the textbook infinite loop.',
      },
    },
    {
      id: 't4q3',
      title: 'Q3 — First ten Fibonacci numbers',
      statement: 'Display the first ten values of the Fibonacci sequence: f1 = 1, f2 = 1, fn = fn−1 + fn−2.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The recurrence needs **two rolling variables** — the current and previous values — which shift each pass. Print before you shift.' },
        { level: 2, label: 'Approach', text: 'Start `int f1 = 1, f2 = 1;` print both, then loop 8 more times: compute `next = f1 + f2`, print it, then slide the window: f1 = f2; f2 = next.' },
        { level: 3, label: 'Architecture', text: 'The "sliding window" pattern: f1 and f2 hold the two most recent values; each pass computes their sum, then both variables move one step forward. The order of assignments matters — f1 = f2 BEFORE f2 = next, or you lose the old f2. Ten values total: 2 printed before the loop + 8 in it (or loop 10 times with a different setup).' },
        { level: 4, label: 'Skeleton', text: 'int f1 = 1, f2 = 1;\nSystem.out.print(f1 + " " + f2 + " ");\nfor (int i = 3; i <= 10; i++) {\n    int next = f1 + f2;\n    System.out.print(next + " ");\n    f1 = f2;\n    f2 = next;\n}' },
      ],
      answer: {
        code:
`public class Fibonacci {
    public static void main(String[] args) {
        int f1 = 1;
        int f2 = 1;

        System.out.print(f1 + " " + f2 + " ");

        for (int i = 3; i <= 10; i++) {
            int next = f1 + f2;
            System.out.print(next + " ");
            f1 = f2;      // slide the window
            f2 = next;
        }
        System.out.println();
    }
}`,
        explanation: 'The sliding window is the heart: f1/f2 always hold the two latest values, next is their sum, then both shift. Assignment order is critical — f1 = f2 must come first, otherwise the old f2 is destroyed before being saved into f1. Output: 1 1 2 3 5 8 13 21 34 55.',
      },
    },
    {
      id: 't4q4',
      title: 'Q4 — String in reverse',
      statement: 'Display a string in reverse order. Use String.length() to get the length of the string.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Walk the string **from the last character to the first** with charAt. Where does the last character live?' },
        { level: 2, label: 'Approach', text: '`for (int i = s.length() - 1; i >= 0; i--) System.out.print(s.charAt(i));` — index length()−1 is the last character, index 0 the first.' },
        { level: 3, label: 'Architecture', text: 'The backwards index loop: start at length()−1 (Strings are 0-indexed, so length() itself would be out of bounds), decrement to 0 inclusive. Note length() is the String METHOD here — the parentheses are required. Building a reversed String with concatenation is the variant that can reuse the result.' },
        { level: 4, label: 'Skeleton', text: 'String s = "Program";\nfor (int i = s.length() - 1; i >= 0; i--)\n    System.out.print(s.charAt(i));' },
      ],
      answer: {
        code:
`public class ReverseString {
    public static void main(String[] args) {
        String s = "Program";

        for (int i = s.length() - 1; i >= 0; i--) {
            System.out.print(s.charAt(i));
        }
        System.out.println();
    }
}`,
        explanation: 'The reverse walk: index from length()−1 down to 0 — starting at length() would throw a StringIndexOutOfBoundsException. length() (with parentheses — the String method) bounds the loop; charAt(i) reads each character in reverse. "Program" prints as "margorP".',
      },
    },
  ],
};

export const lab4 = {
  id: 'lab4',
  title: 'Lab 4 — Repetition',
  subtitle: 'Factors, series sums, statistics with sentinel, calendars, dice races, digit counts, primes.',
  questions: [
    {
      id: 'l4q1',
      title: 'Q1 — All factors of an integer',
      statement: 'Accept an integer from the user and display all its factors in increasing order.',
      hints: [
        { level: 1, label: 'Nudge', text: 'A factor of n divides it with **remainder 0**. Test every candidate from 1 up to n and print the ones that pass.' },
        { level: 2, label: 'Approach', text: '`for (int i = 1; i <= n; i++) if (n % i == 0) System.out.print(i + " ");` — a single filtered loop, ascending by construction.' },
        { level: 3, label: 'Architecture', text: 'The loop bound is i <= n (n divides itself). % gives the remainder; == 0 flags divisibility. Ascending order is free because i increases. A number-theory refinement: factors pair up (i and n/i), so searching only to √n and printing both halves would be faster — but the straightforward 1..n scan is the expected chapter-level answer.' },
        { level: 4, label: 'Skeleton', text: 'int n = in.nextInt();\nSystem.out.print("Factors: ");\nfor (int i = 1; i <= n; i++) {\n    if (n % i == 0)\n        System.out.print(i + " ");\n}\nSystem.out.println();' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class Factors {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter an integer: ");
        int n = in.nextInt();

        System.out.print("Factors of " + n + ": ");
        for (int i = 1; i <= n; i++) {
            if (n % i == 0) {
                System.out.print(i + " ");
            }
        }
        System.out.println();
    }
}`,
        explanation: 'One loop, one test: i is a factor exactly when n % i == 0. The bound i <= n includes n itself (every number is its own factor), and ascending order falls out of the increasing loop. For 12: 1 2 3 4 6 12.',
      },
    },
    {
      id: 'l4q2',
      title: 'Q2 — Sum of the series 1 + (1+2) + (1+2+3) + …',
      statement: 'Accept an integer n and sum the series 1 + (1+2) + (1+2+3) + … + (1+2+3+…+n).',
      hints: [
        { level: 1, label: 'Nudge', text: 'Each bracket is itself a sum — so this is **nested accumulation**: an inner loop computes one bracket, an outer loop adds the brackets together.' },
        { level: 2, label: 'Approach', text: '`for (int k = 1; k <= n; k++) { int inner = 0; for (int j = 1; j <= k; j++) inner += j; total += inner; }` — inner resets to 0 for every bracket.' },
        { level: 3, label: 'Architecture', text: 'The inner accumulator MUST reset inside the outer loop — forgetting that is the classic bug (brackets would grow cumulatively). For n = 3: 1 + 3 + 6 = 10. A neat alternative uses the Gauss formula k(k+1)/2 per bracket — same result, no inner loop, but the nested version demonstrates the pattern.' },
        { level: 4, label: 'Skeleton', text: 'int total = 0;\nfor (int k = 1; k <= n; k++) {\n    int inner = 0;\n    for (int j = 1; j <= k; j++)\n        inner += j;\n    total += inner;\n}\nSystem.out.println(total);' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class SeriesSum {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter n: ");
        int n = in.nextInt();

        int total = 0;
        for (int k = 1; k <= n; k++) {
            int inner = 0;                  // reset per bracket
            for (int j = 1; j <= k; j++) {
                inner += j;
            }
            total += inner;
        }

        System.out.println("Sum of series: " + total);
    }
}`,
        explanation: 'Nested accumulation: the inner loop builds (1+2+…+k) for each k, the outer adds each bracket to the total. The inner reset is the load-bearing line — without `int inner = 0` inside the outer loop, one runaway accumulator would produce a completely different (wrong) series. For n = 3 the answer is 1 + 3 + 6 = 10.',
      },
    },
    {
      id: 'l4q3',
      title: 'Q3 — Score statistics until negative',
      statement: 'Calculate the minimum, maximum, average and standard deviation of exam scores. Accept scores until a negative score is entered.',
      hints: [
        { level: 1, label: 'Nudge', text: 'A **sentinel loop** (negative = stop) plus running statistics: min, max, sum, sum of squares — and a count. Standard deviation needs the sum of squares.' },
        { level: 2, label: 'Approach', text: 'Read score; while score >= 0: update count, sum, sumSq, min, max; read again. Seed min/max from the FIRST score (not 0/101). Average = (double) sum/count; s = sqrt(sumSq/count − average²) — the population form.' },
        { level: 3, label: 'Architecture', text: 'One pass, five accumulators: count, sum, sumSq, min, max — the sentinel never enters them because the while condition rejects it BEFORE the body. The first score must seed min and max (use a flag or read the first score before the loop and handle it). The population standard deviation: s = √(Σx²/n − mean²) — every piece is already accumulated.' },
        { level: 4, label: 'Skeleton', text: 'int count = 0, sum = 0, sumSq = 0;\nint min = Integer.MAX_VALUE, max = Integer.MIN_VALUE;\nint score = in.nextInt();\nwhile (score >= 0) {\n    count++;\n    sum += score;\n    sumSq += score * score;\n    if (score < min) min = score;\n    if (score > max) max = score;\n    score = in.nextInt();\n}\ndouble avg = (double) sum / count;\ndouble s = Math.sqrt((double) sumSq / count - avg * avg);' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class ScoreStats {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);

        int count = 0;
        int sum = 0;
        int sumSq = 0;
        int min = Integer.MAX_VALUE;
        int max = Integer.MIN_VALUE;

        System.out.print("Enter scores (negative to stop): ");
        int score = in.nextInt();

        while (score >= 0) {
            count++;
            sum += score;
            sumSq += score * score;
            if (score < min) min = score;
            if (score > max) max = score;
            score = in.nextInt();          // sentinel refresh
        }

        if (count == 0) {
            System.out.println("No scores entered");
        } else {
            double avg = (double) sum / count;
            double s = Math.sqrt((double) sumSq / count - avg * avg);

            System.out.println("Minimum: " + min);
            System.out.println("Maximum: " + max);
            System.out.printf("Average: %.2f%n", avg);
            System.out.printf("Standard deviation: %.2f%n", s);
        }
    }
}`,
        explanation: 'One pass, five running statistics: count, sum, sum-of-squares, min and max. The sentinel (any negative) fails the while condition so it never contaminates the totals; the re-read at the END of the body is what lets the loop end. Seeding min/max with Integer.MAX_VALUE/MIN_VALUE (the wrapper constants) makes the first real score update both. The population standard deviation √(Σx²/n − mean²) reuses sumSq and the average — no second pass over the data needed.',
      },
    },
    {
      id: 'l4q4',
      title: 'Q4 — Calendar for May and August',
      statement: 'Ask for the year and the first day of the year (0 = Sunday … 6 = Saturday). Display the calendar for May and August.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Two sub-problems: which **weekday does the 1st of the target month fall on**, and **how many days are in that month**? Both come from the first-day-of-year value plus day counting.' },
        { level: 2, label: 'Approach', text: 'Count the days before the target month: for May, Jan(31)+Feb(28)+Mar(31)+Apr(30) — plus a leap-day if the year is a leap year. The weekday of May 1st = (firstDay + daysBefore) % 7. August: days through July, similarly. Then print the header and 7-wide grid, padding firstDayOfMonth blanks.' },
        { level: 3, label: 'Architecture', text: 'The day-count table {31,28,31,30,31,30,31,31} indexed by month drives everything; a leap year adds 1 to every month after February. The calendar print is a loop over 1..31 printing the day number, with `\\t` or fixed-width spacing, and a **newline every time (day + startWeekday) % 7 == 0** — so the padding naturally aligns the first row. Compute the start weekday ONCE per displayed month, then reuse the print loop for May and August.' },
        { level: 4, label: 'Skeleton', text: 'int firstDay = in.nextInt();\nint[] daysInMonth = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};\n// adjust February for leap years\n// daysBefore(month) = sum of daysInMonth[0..month-1]\nint start = (firstDay + daysBefore) % 7;\nSystem.out.println("MAY  " + year);\nSystem.out.println("Sun Mon Tue Wed Thu Fri Sat");\nfor (int i = 0; i < start; i++) System.out.print("    ");\nfor (int day = 1; day <= 31; day++) {\n    System.out.printf("%-4d", day);\n    if ((day + start) % 7 == 0) System.out.println();\n}' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class Calendar {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Enter year: ");
        int year = in.nextInt();
        System.out.print("Enter first day of year (0=Sun..6=Sat): ");
        int firstDay = in.nextInt();

        boolean leap = (year % 4 == 0 && year % 100 != 0)
                    || (year % 400 == 0);

        int[] daysInMonth = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
        if (leap) daysInMonth[1] = 29;

        // May = month index 4, August = month index 7
        printMonth("MAY", year, 4, daysInMonth, firstDay, leap);
        printMonth("AUGUST", year, 7, daysInMonth, firstDay, leap);
    }

    public static void printMonth(String name, int year, int monthIndex,
                                  int[] daysInMonth, int firstDay, boolean leap) {
        int daysBefore = 0;
        for (int m = 0; m < monthIndex; m++) {
            daysBefore += daysInMonth[m];
        }
        int start = (firstDay + daysBefore) % 7;

        System.out.println();
        System.out.println(name + " " + year);
        System.out.println("Sun Mon Tue Wed Thu Fri Sat");

        for (int i = 0; i < start; i++) {
            System.out.print("    ");
        }
        for (int day = 1; day <= daysInMonth[monthIndex]; day++) {
            System.out.printf("%-4d", day);
            if ((day + start) % 7 == 0) {
                System.out.println();
            }
        }
        System.out.println();
    }
}`,
        explanation: 'Two ideas stack up. First, the start weekday: sum the lengths of all months before the target, add the first-day offset, and take % 7 — leap-year February corrected first, because it shifts every month from March on. Second, the grid: pad `start` blank 4-char slots, then print each day left-aligned in 4 characters and break the line exactly when (day + start) % 7 == 0 — the padding makes the first row align and the modulo keeps every later row at seven columns. printMonth is reused for both May and August, exactly the kind of structure Chapter 6 methods will formalise.',
      },
    },
    {
      id: 'l4q5',
      title: 'Q5 — Two-player dice race to 100',
      statement: 'Two players take turns rolling a dice. The first to reach more than 100 points wins. If a player rolls a 6, they score 6 points and roll again.',
      hints: [
        { level: 1, label: 'Nudge', text: 'A **turn-based loop** that runs until someone passes 100 — and within a turn, an inner loop that continues while the dice shows 6.' },
        { level: 2, label: 'Approach', text: 'while (p1 <= 100 && p2 <= 100): for the current player, do { roll = nextInt(6)+1; add to score } while (roll == 6) — the extra-roll rule. Then switch turns (a boolean or player index). After the loop, print the winner.' },
        { level: 3, label: 'Architecture', text: 'The do-while is the natural shape for the roll-again rule: every turn has at least one roll, and a 6 grants another. Turn switching via `current = !current` or `turn = 1 - turn` keeps the loop one body. Note the exit condition is checked BETWEEN turns — a player finishing their bonus rolls on 101 wins immediately, before the opponent rolls again. Print each roll so the game is followable.' },
        { level: 4, label: 'Skeleton', text: 'int p1 = 0, p2 = 0;\nboolean playerOne = true;\nwhile (p1 <= 100 && p2 <= 100) {\n    int roll;\n    do {\n        roll = r.nextInt(6) + 1;\n        if (playerOne) p1 += roll; else p2 += roll;\n        System.out.println("P" + (playerOne ? 1 : 2) + " rolls " + roll);\n    } while (roll == 6);\n    playerOne = !playerOne;\n}\nSystem.out.println(p1 > 100 ? "Player 1 wins!" : "Player 2 wins!");' },
      ],
      answer: {
        code:
`import java.util.Random;

public class DiceRace {
    public static void main(String[] args) {
        Random r = new Random();
        int p1 = 0;
        int p2 = 0;
        boolean playerOne = true;

        while (p1 <= 100 && p2 <= 100) {
            int roll;
            do {
                roll = r.nextInt(6) + 1;
                if (playerOne) {
                    p1 += roll;
                } else {
                    p2 += roll;
                }
                System.out.println("Player " + (playerOne ? 1 : 2)
                    + " rolls " + roll
                    + " (" + (playerOne ? p1 : p2) + " total)");
            } while (roll == 6);       // a 6 grants another roll

            playerOne = !playerOne;    // pass the turn
        }

        if (p1 > 100) {
            System.out.println("Player 1 wins with " + p1 + "!");
        } else {
            System.out.println("Player 2 wins with " + p2 + "!");
        }
    }
}`,
        explanation: 'Two nested loop ideas: the outer while drives turns until someone exceeds 100; the inner do-while enforces the roll-again rule — every turn rolls at least once (hence do-while, not while), and a 6 chains another roll to the SAME player before the turn passes. The boolean flip switches turns, and because the exit check sits between turns, a player who crosses 100 mid-bonus-streak wins immediately.',
      },
    },
    {
      id: 'l4q7',
      title: 'Q7 — Mortgage amortization table',
      statement: 'Calculate a mortgage loan and print the amortization table with an equal total payment plan: each month, interest is charged on the remaining balance, the payment is fixed, and the balance reduces by (payment − interest) until it is repaid.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Each row of the table: **interest = balance × monthlyRate**, **principal = payment − interest**, **balance −= principal**. Repeat monthly while the balance is above zero. The fixed payment comes from the standard loan formula.' },
        { level: 2, label: 'Approach', text: 'Inputs: principal P, annual rate, years Y. monthlyRate = rate/100/12; n = Y*12. Fixed payment M = P·i/(1 − (1+i)^−n) — computed with Math.pow. Then loop month = 1..n: compute interest, principal, new balance; printf a table row with all three. Guard the final month: the last payment closes any rounding gap.' },
        { level: 3, label: 'Architecture', text: 'The equal-total-payment plan: every month the SPLIT between interest and principal shifts — early rows are interest-heavy (large balance), late rows are principal-heavy. That shift is the whole insight of an amortization table, and it falls out of the loop with no special cases. The payment formula uses Math.pow(1 + i, n) — the only new tool, and it is just exponentiation. Format with printf: `%-8d%-12.2f%-12.2f%.2f` for month/interest/principal/balance, with a header row printed once.' },
        { level: 4, label: 'Skeleton', text: 'double i = rate / 100 / 12;\nint n = years * 12;\ndouble m = principal * i / (1 - Math.pow(1 + i, -n));\nSystem.out.printf("%-8s%-12s%-12s%s%n", "Month", "Interest", "Principal", "Balance");\ndouble balance = principal;\nfor (int month = 1; month <= n && balance > 0; month++) {\n    double interest = balance * i;\n    double repaid = m - interest;\n    if (repaid > balance) repaid = balance;   // final row: close exactly\n    balance -= repaid;\n    System.out.printf("%-8d%-12.2f%-12.2f%.2f%n", month, interest, repaid, balance);\n}' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class Mortgage {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.print("Loan amount: ");
        double principal = in.nextDouble();
        System.out.print("Annual interest rate (%): ");
        double rate = in.nextDouble();
        System.out.print("Years: ");
        int years = in.nextInt();

        double i = rate / 100 / 12;          // monthly rate
        int n = years * 12;                  // number of months

        // equal total payment
        double payment = principal * i
            / (1 - Math.pow(1 + i, -n));

        System.out.printf("Monthly payment: %.2f%n", payment);
        System.out.printf("%-8s%-12s%-12s%s%n",
            "Month", "Interest", "Principal", "Balance");

        double balance = principal;
        for (int month = 1; month <= n && balance > 0.005; month++) {
            double interest = balance * i;
            double repaid = payment - interest;
            if (repaid > balance) {
                repaid = balance;            // final payment closes exactly
            }
            balance -= repaid;

            System.out.printf("%-8d%-12.2f%-12.2f%.2f%n",
                month, interest, repaid, balance);
        }
    }
}`,
        explanation: 'The monthly mechanics are three lines — interest on the outstanding balance, principal = payment − interest, balance shrinks by the principal — and the loop reveals the amortization insight for free: early rows pay mostly interest, late rows mostly principal, because the balance itself decays. The equal payment comes from the standard formula P·i/(1−(1+i)^−n) using Math.pow. The final-row guard caps the last repayment at the remaining balance so rounding never leaves a phantom 0.01 debt, and printf\'s %-12.2f columns keep the table readable.',
      },
    },
    {
      id: 'l4q6',
      title: 'Q6 — Number of digits',
      statement: 'Generate a non-negative random integer and display the number of digits in the integer.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The digit-count pattern: **divide by 10 repeatedly** and count how many divisions it takes to reach 0. Each division removes one digit.' },
        { level: 2, label: 'Approach', text: 'Generate n. `int digits = 0; int m = n; do { m = m / 10; digits++; } while (m > 0);` — a do-while, because even 0 has one digit (the body must run once).' },
        { level: 3, label: 'Architecture', text: 'The do-while is not arbitrary: n = 0 must report 1 digit, and a while loop would skip the body entirely (0/10 = 0 immediately). Keep a copy of n for display since the division destroys it. Digits of 4739: 4739→473→47→4→0 = 4 divisions = 4 digits.' },
        { level: 4, label: 'Skeleton', text: 'int n = g.nextInt();\nint original = n;\nint digits = 0;\ndo {\n    n = n / 10;\n    digits++;\n} while (n > 0);\nSystem.out.println(original + " has " + digits + " digits");' },
      ],
      answer: {
        code:
`import java.util.Random;

public class DigitCount {
    public static void main(String[] args) {
        Random g = new Random();
        int n = Math.abs(g.nextInt());      // non-negative
        int original = n;

        int digits = 0;
        do {
            n = n / 10;      // remove one digit
            digits++;
        } while (n > 0);     // do-while: even 0 has 1 digit

        System.out.println(original + " has " + digits + " digits");
    }
}`,
        explanation: 'Each division by 10 strips the last digit; counting divisions until the value hits 0 counts the digits. The do-while is the correct form because the body must run at least once — otherwise 0 (a valid non-negative random) would report 0 digits instead of 1. The original is preserved for the display since n is consumed.',
      },
    },
    {
      id: 'l4q8',
      title: 'Q8 — First n prime numbers',
      statement: 'Generate the first n prime numbers, where n is a random integer within 0 to 100.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Two nested ideas: **is this number prime?** (trial division — any divisor from 2 up?) and **keep going until n primes are found**. The outer driver is a while on the count, not a for over numbers.' },
        { level: 2, label: 'Approach', text: '`int found = 0, candidate = 2;` while found < n: test candidate for divisibility by 2..candidate−1 (or up to candidate/2 or √candidate); if no divisor, print it and found++. Always candidate++.' },
        { level: 3, label: 'Architecture', text: 'The primality test is a boolean flag plus an inner loop with an early break on the first divisor found — testing 2..candidate−1 is the chapter-level bound (up to √candidate is faster but optional). The outer loop counts PRIMES, so candidates that fail do not advance the count — while is mandatory. Handle n = 0: the while never runs, nothing prints. 1 is not prime; start candidates at 2.' },
        { level: 4, label: 'Skeleton', text: 'int n = g.nextInt(101);      // 0-100\nint found = 0;\nint candidate = 2;\nwhile (found < n) {\n    boolean prime = true;\n    for (int d = 2; d < candidate; d++)\n        if (candidate % d == 0) { prime = false; break; }\n    if (prime) {\n        System.out.print(candidate + " ");\n        found++;\n    }\n    candidate++;\n}' },
      ],
      answer: {
        code:
`import java.util.Random;

public class FirstPrimes {
    public static void main(String[] args) {
        Random g = new Random();
        int n = g.nextInt(101);          // 0 to 100 primes wanted

        System.out.println("n = " + n);
        int found = 0;
        int candidate = 2;               // 1 is not prime

        while (found < n) {
            boolean prime = true;
            for (int d = 2; d < candidate; d++) {
                if (candidate % d == 0) {
                    prime = false;
                    break;               // first divisor settles it
                }
            }
            if (prime) {
                System.out.print(candidate + " ");
                found++;
            }
            candidate++;                 // advances EVERY pass
        }
        System.out.println();
    }
}`,
        explanation: 'The outer while counts primes found — candidates that fail the test do not advance the count, which is why a for over candidates would be wrong. The inner loop is trial division with an early break: the moment any divisor lands, the flag flips and no further testing is wasted. Candidates start at 2 (1 is not prime by definition) and n = 0 simply prints nothing — the while body never runs.',
      },
    },
  ],
};
