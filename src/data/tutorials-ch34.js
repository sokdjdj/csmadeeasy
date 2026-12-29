// Tutorial Guide — Chapter 3 & 4 homework from the lecture decks.
// Each question: statement, hints (4 levels), sample answer, explanation.

export const homeworkCh3 = {
  id: 'hw3',
  title: 'Chapter 3 Homework — Selection',
  subtitle: 'Six independent exercises from the Chapter 3 deck: classification, leap years, menus, comparisons.',
  questions: [
    {
      id: 'hw3q1',
      title: 'HW1 — Mark classifier',
      statement: 'Read an integer mark. Reject marks outside 0 to 100 with "Invalid". Apply: 80–100 A, 65–79 B, 50–64 C, 0–49 F. Print the grade.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Two jobs: **validate** the input range first, then **classify** in descending threshold order. An if-else ladder does both.' },
        { level: 2, label: 'Approach', text: 'First branch: `mark < 0 || mark > 100` → Invalid. Then test `mark >= 80` → A, `mark >= 65` → B, `mark >= 50` → C, else F. Read with `in.nextInt()` from a Scanner named in.' },
        { level: 3, label: 'Architecture', text: 'Validation comes FIRST so invalid marks exit before any threshold logic. Thresholds go high-to-low: by the time execution reaches `mark >= 65`, the >= 80 test already failed — so no upper bound is needed in each condition. Exactly one branch of a ladder runs.' },
        { level: 4, label: 'Skeleton', text: 'int mark = in.nextInt();\nif (mark < 0 || mark > 100)\n    System.out.println("Invalid");\nelse if (mark >= 80)\n    System.out.println("A");\nelse if (mark >= 65)\n    System.out.println("B");\nelse if (mark >= 50)\n    System.out.println("C");\nelse\n    System.out.println("F");' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class MarkClassifier {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int mark = in.nextInt();

        if (mark < 0 || mark > 100) {
            System.out.println("Invalid");
        } else if (mark >= 80) {
            System.out.println("A");
        } else if (mark >= 65) {
            System.out.println("B");
        } else if (mark >= 50) {
            System.out.println("C");
        } else {
            System.out.println("F");
        }
    }
}`,
        explanation: 'The ladder order does the heavy lifting: each false condition establishes an upper bound for the next. At mark = 65 the >= 80 test fails and >= 65 succeeds → B. Validation-first means −1 and 101 never reach the thresholds.',
      },
    },
    {
      id: 'hw3q2',
      title: 'HW2 — Leap-year decision',
      statement: 'Read a positive integer year; "Invalid" if not positive. A year is a leap year if divisible by 400, OR divisible by 4 but not by 100. Print "Leap year" or "Common year".',
      hints: [
        { level: 1, label: 'Nudge', text: 'The whole problem is **one boolean expression** using %, && and || — plus a validation check before it.' },
        { level: 2, label: 'Approach', text: 'First `year <= 0` → Invalid. Otherwise compute `boolean leap = year % 400 == 0 || (year % 4 == 0 && year % 100 != 0);` and print based on it. Test 2000 (leap), 1900 (common — the century trap), 2024 (leap), 2023 (common), 0 (invalid).' },
        { level: 3, label: 'Architecture', text: 'The parentheses around `year % 4 == 0 && year % 100 != 0` are load-bearing: && binds tighter than ||, but the grouping states the intent — "divisible by 4 AND not by 100". The 400 rule fires first; the parentheses make the non-century rule a single unit of the OR. 1900 is divisible by 4 and 100 but NOT 400 → common.' },
        { level: 4, label: 'Skeleton', text: 'int year = in.nextInt();\nif (year <= 0)\n    System.out.println("Invalid");\nelse {\n    boolean leap = year % 400 == 0\n        || (year % 4 == 0 && year % 100 != 0);\n    System.out.println(leap ? "Leap year" : "Common year");\n}' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class LeapYear {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int year = in.nextInt();

        if (year <= 0) {
            System.out.println("Invalid");
        } else {
            boolean leap = year % 400 == 0
                || (year % 4 == 0 && year % 100 != 0);
            System.out.println(leap ? "Leap year" : "Common year");
        }
    }
}`,
        explanation: 'The compound condition encodes the Gregorian rule directly: the 400 case is checked first, then the parenthesised "by 4 but not 100" case. The ternary prints one of the two outcomes from the boolean — 1900 fails both (not ÷400, and ÷100 blocks the second arm) so it is a Common year.',
      },
    },
    {
      id: 'hw3q3',
      title: 'HW3 — Ticket price',
      statement: 'Read age (int) and student status (word, yes/no, case-insensitive). Accept ages 0–120, reject other ages or status. Pricing: under 12 or at least 60 → RM8; otherwise student → RM10; otherwise RM15.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Three concerns in order: **validate** both inputs, apply the **age rule** (it has priority), then the student rule. The status comparison must ignore case.' },
        { level: 2, label: 'Approach', text: 'Read age then `String status = in.next();`. Compute `boolean student = status.equalsIgnoreCase("yes");` and a validity check accepting only yes/no. Ladder: invalid → RM8 (age < 12 || age >= 60) → RM10 (student) → RM15.' },
        { level: 3, label: 'Architecture', text: 'Validation gathers everything that disqualifies (bad age OR bad status) into ONE branch so the pricing ladder stays clean. The age rule must precede the student rule — a 60-year-old student pays RM8, a 12-year-old student pays RM10. Status is a single word, so next() (not nextLine()) is correct.' },
        { level: 4, label: 'Skeleton', text: 'int age = in.nextInt();\nString status = in.next();\nboolean student = status.equalsIgnoreCase("yes");\nboolean valid = student || status.equalsIgnoreCase("no");\nif (age < 0 || age > 120 || !valid)\n    System.out.println("Invalid");\nelse if (age < 12 || age >= 60)\n    System.out.println("RM8");\nelse if (student)\n    System.out.println("RM10");\nelse\n    System.out.println("RM15");' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class TicketPrice {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int age = in.nextInt();
        String status = in.next();

        boolean student = status.equalsIgnoreCase("yes");
        boolean valid = student || status.equalsIgnoreCase("no");

        if (age < 0 || age > 120 || !valid) {
            System.out.println("Invalid");
        } else if (age < 12 || age >= 60) {
            System.out.println("RM8");
        } else if (student) {
            System.out.println("RM10");
        } else {
            System.out.println("RM15");
        }
    }
}`,
        explanation: 'The boolean `student` is computed once with equalsIgnoreCase so "YES", "yes" and "Yes" all work; `valid` confirms the status was actually yes or no. Ladder order gives the age discount priority over the student price, exactly as the rules require.',
      },
    },
    {
      id: 'hw3q4',
      title: 'HW4 — Calculator menu',
      statement: 'Read two doubles then an operator char (+, -, *, /). Use classic switch. Division by zero prints "Cannot divide by zero"; other operators print "Invalid operator".',
      hints: [
        { level: 1, label: 'Nudge', text: 'This is the **switch version** of a decision — one selector value (the char) against constant cases. Only the / case needs extra logic inside it.' },
        { level: 2, label: 'Approach', text: 'Read a, b with nextDouble, then `char op = in.next().charAt(0);` — take the first character of the typed word. Four arithmetic cases with break each; the / case nests an if for b == 0; default handles unknown operators.' },
        { level: 3, label: 'Architecture', text: 'Every case MUST end with break (or the next case\'s body falls through). The zero-divisor check lives INSIDE case \'/\' as a nested if-else — computing a/b is only safe in the else. Read order matters: numbers first, then the operator.' },
        { level: 4, label: 'Skeleton', text: 'double a = in.nextDouble(), b = in.nextDouble();\nchar op = in.next().charAt(0);\nswitch (op) {\n    case '+': System.out.println(a + b); break;\n    case '-': System.out.println(a - b); break;\n    case '*': System.out.println(a * b); break;\n    case '/':\n        if (b == 0)\n            System.out.println("Cannot divide by zero");\n        else\n            System.out.println(a / b);\n        break;\n    default: System.out.println("Invalid operator");\n}' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class Calculator {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        double a = in.nextDouble(), b = in.nextDouble();
        char op = in.next().charAt(0);

        switch (op) {
            case '+':
                System.out.println(a + b);
                break;
            case '-':
                System.out.println(a - b);
                break;
            case '*':
                System.out.println(a * b);
                break;
            case '/':
                if (b == 0) {
                    System.out.println("Cannot divide by zero");
                } else {
                    System.out.println(a / b);
                }
                break;
            default:
                System.out.println("Invalid operator");
        }
    }
}`,
        explanation: 'The switch selects by the exact operator character; each case ends in break to prevent fall-through. The division case defends against b == 0 BEFORE dividing — an if-else nested inside the case, which is perfectly legal since a case body is just a group of statements.',
      },
    },
    {
      id: 'hw3q5',
      title: 'HW5 — Name comparison',
      statement: 'Read two single-word names. Equal ignoring case → "Same name"; otherwise print them in lexicographic order ignoring case, preserving original spelling. (Zara, ali → "ali Zara")',
      hints: [
        { level: 1, label: 'Nudge', text: 'One call does the ordering: **compareToIgnoreCase**. Its SIGN (not its magnitude) tells you the order; zero means equal.' },
        { level: 2, label: 'Approach', text: 'Read both names with next(). `int order = a.compareToIgnoreCase(b);` then a three-way ladder: order == 0 → "Same name"; order < 0 → a comes first, print a then b; else b then a.' },
        { level: 3, label: 'Architecture', text: 'compareToIgnoreCase handles the case-insensitive comparison without altering the stored strings — the ORIGINAL spelling (Zara with capital Z) survives into the output. Compare the result with 0, never with −1 or 1: only the sign is specified.' },
        { level: 4, label: 'Skeleton', text: 'String a = in.next();\nString b = in.next();\nint order = a.compareToIgnoreCase(b);\nif (order == 0)\n    System.out.println("Same name");\nelse if (order < 0)\n    System.out.println(a + " " + b);\nelse\n    System.out.println(b + " " + a);' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class NameOrder {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String a = in.next();
        String b = in.next();

        int order = a.compareToIgnoreCase(b);

        if (order == 0) {
            System.out.println("Same name");
        } else if (order < 0) {
            System.out.println(a + " " + b);
        } else {
            System.out.println(b + " " + a);
        }
    }
}`,
        explanation: 'One comparison, three outcomes: zero (equal ignoring case), negative (a before b), positive (b before a). Because compareToIgnoreCase only READS the strings, "Zara" keeps its capital in the output while still sorting after "ali".',
      },
    },
    {
      id: 'hw3q6',
      title: 'HW6 — Smaller value and parity',
      statement: 'Read two integers a and b. Use ?: to choose the smaller value, and another ?: to choose "Even" or "Odd" for it. Print the number and its parity. (8, 3 → "3 Odd"; -4, 2 → "-4 Even")',
      hints: [
        { level: 1, label: 'Nudge', text: 'Two chained ternary **expressions**, each producing a value: one picks the smaller number, one picks the parity string.' },
        { level: 2, label: 'Approach', text: '`int smaller = a <= b ? a : b;` then `String parity = smaller % 2 == 0 ? "Even" : "Odd";` and print both. Note a <= b (not <) so equal values pick a cleanly.' },
        { level: 3, label: 'Architecture', text: 'The ternary is an EXPRESSION — its result is assigned to a variable, which an if-else statement cannot do. The parity test `smaller % 2 == 0` works for negatives and zero too: Java\'s % keeps the dividend\'s sign, but == 0 is unaffected by it. When a == b, a <= b is true and a is chosen — either value gives the same result.' },
        { level: 4, label: 'Skeleton', text: 'int a = in.nextInt();\nint b = in.nextInt();\nint smaller = a <= b ? a : b;\nString parity = smaller % 2 == 0 ? "Even" : "Odd";\nSystem.out.println(smaller + " " + parity);' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class SmallerParity {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int a = in.nextInt();
        int b = in.nextInt();

        int smaller = a <= b ? a : b;
        String parity = smaller % 2 == 0 ? "Even" : "Odd";

        System.out.println(smaller + " " + parity);
    }
}`,
        explanation: 'Two value-choosing expressions, no statements: the first ternary selects the smaller (or either, when equal); the second maps the remainder to a word. `smaller % 2 == 0` correctly classifies −4 as Even and 0 as Even.',
      },
    },
  ],
};

export const homeworkCh4 = {
  id: 'hw4',
  title: 'Chapter 4 Homework — Repetition',
  subtitle: 'Five exercises from the Chapter 4 deck: statistics, sentinels, menus, triangles, and loop tracing.',
  questions: [
    {
      id: 'hw4q1',
      title: 'HW1 — Integer statistics',
      statement: 'Read a nonnegative count n, then exactly n integers. With a while loop compute the sum and the decimal average (two decimals). n = 0 prints "No input". Reject negative n.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The counter pattern: a **counter** counts reads, a **sum** accumulates them. The average needs a CAST — and n = 0 must not divide at all.' },
        { level: 2, label: 'Approach', text: 'Validate n < 0 → reject. Guard n == 0 → "No input". Otherwise `while (counter < n)` { read, sum +=, counter++ }. Print `%.2f` of `(double) sum / n`.' },
        { level: 3, label: 'Architecture', text: 'Input → accumulate → report. Three decisions stack up: validate n, guard the empty case, then loop exactly n times. The cast to double BEFORE dividing is the integer-division fix from Chapter 2; the guard prevents dividing by zero. Test: n=3 with 2 4 10 → average 5.33.' },
        { level: 4, label: 'Skeleton', text: 'int n = in.nextInt();\nif (n < 0) { System.out.println("Invalid"); return; }\nif (n == 0) { System.out.println("No input"); return; }\nint sum = 0, counter = 0;\nwhile (counter < n) {\n    sum += in.nextInt();\n    counter++;\n}\nSystem.out.printf("Average: %.2f%n", (double) sum / n);' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class IntegerStats {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();

        if (n < 0) {
            System.out.println("Invalid");
        } else if (n == 0) {
            System.out.println("No input");
        } else {
            int sum = 0;
            int counter = 0;
            while (counter < n) {
                sum += in.nextInt();
                counter++;
            }
            System.out.printf("Average: %.2f%n", (double) sum / n);
        }
    }
}`,
        explanation: 'Validation and the empty-case guard run before the loop, so the while only handles the real work. counter < n runs the body exactly n times; the cast (double) sum / n avoids integer division (16/3 would truncate to 5 instead of 5.33). %.2f formats the two decimal places.',
      },
    },
    {
      id: 'hw4q2',
      title: 'HW2 — Marks until a sentinel',
      statement: 'Read integer marks until −1. Accept only 0–100; other values print "Invalid mark" and read again. Print the count and average of accepted marks, or "No valid marks" if none. The sentinel never counts.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The **sentinel pattern**: read before the loop AND at the end of the body, loop while not the sentinel. Validation is a nested if inside the loop.' },
        { level: 2, label: 'Approach', text: '`int number = in.nextInt(); while (number != -1) { …process…; number = in.nextInt(); }`. Inside: if 0–100, count++ and sum +=; else print "Invalid mark". After: count > 0 → average with cast; else "No valid marks".' },
        { level: 3, label: 'Architecture', text: 'The prime-directive of sentinel loops: **the read must be the last statement of the body** so the condition sees fresh data. Processing = filter (validity check) then accumulate. The sentinel −1 fails the loop condition before ever entering the body, so it can never be counted — that is the design.' },
        { level: 4, label: 'Skeleton', text: 'int sum = 0, count = 0;\nint number = in.nextInt();\nwhile (number != -1) {\n    if (number >= 0 && number <= 100) {\n        sum += number;\n        count++;\n    } else {\n        System.out.println("Invalid mark");\n    }\n    number = in.nextInt();\n}\nif (count > 0)\n    System.out.printf("Average: %.2f%n", (double) sum / count);\nelse\n    System.out.println("No valid marks");' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class SentinelMarks {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int sum = 0;
        int count = 0;
        int number = in.nextInt();

        while (number != -1) {
            if (number >= 0 && number <= 100) {
                sum += number;
                count++;
            } else {
                System.out.println("Invalid mark");
            }
            number = in.nextInt();   // sentinel refresh — last statement!
        }

        if (count > 0) {
            System.out.printf("Average: %.2f%n", (double) sum / count);
        } else {
            System.out.println("No valid marks");
        }
    }
}`,
        explanation: 'Two nested decisions inside one loop: the while watches for the sentinel, the inner if filters validity. The re-read at the END of the body is what lets the condition change — remove it and the loop never ends. The count>0 guard prevents dividing by zero when every input was invalid or the first value was the sentinel.',
      },
    },
    {
      id: 'hw4q3',
      title: 'HW3 — A repeating menu',
      statement: 'Use do-while to display "1 Play, 2 Scores, Q Quit" repeatedly, reading the first character of each input. 1 → "Playing", 2 → "Scores", Q/q quits after printing "Goodbye", anything else → "Invalid choice".',
      hints: [
        { level: 1, label: 'Nudge', text: 'A menu must **display at least once** — that is exactly the do-while contract. Combine it with the Chapter 3 switch for the choices.' },
        { level: 2, label: 'Approach', text: 'do { print menu; `choice = in.next().charAt(0);` switch on choice with cases 1, 2, Q and q; } while (choice != \'Q\' && choice != \'q\'); then print "Goodbye" once after the loop.' },
        { level: 3, label: 'Architecture', text: 'The loop condition uses **&&**: both "not Q" AND "not q" must hold to continue — a character can never equal both, so with || the condition would be ALWAYS true and the menu would never exit. Q and q get grouped case labels (case \'Q\': case \'q\':) with no body — they just fall through to the break, exiting the switch; the loop condition then ends the loop.' },
        { level: 4, label: 'Skeleton', text: 'char choice;\ndo {\n    System.out.println("1 Play  2 Scores  Q Quit");\n    choice = in.next().charAt(0);\n    switch (choice) {\n        case \'1\': System.out.println("Playing"); break;\n        case \'2\': System.out.println("Scores"); break;\n        case \'Q\': case \'q\': break;\n        default: System.out.println("Invalid choice");\n    }\n} while (choice != \'Q\' && choice != \'q\');\nSystem.out.println("Goodbye");' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class GameMenu {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        char choice;

        do {
            System.out.println("1 Play  2 Scores  Q Quit");
            choice = in.next().charAt(0);

            switch (choice) {
                case '1':
                    System.out.println("Playing");
                    break;
                case '2':
                    System.out.println("Scores");
                    break;
                case 'Q':
                case 'q':
                    break;
                default:
                    System.out.println("Invalid choice");
            }
        } while (choice != 'Q' && choice != 'q');

        System.out.println("Goodbye");
    }
}`,
        explanation: 'do-while guarantees the menu shows before the first choice. The quit condition needs && (NOT ||): with ||, "not Q OR not q" is always true for any character — one of the two must differ — and the loop would run forever. "Goodbye" sits AFTER the loop so it prints exactly once, on exit.',
      },
    },
    {
      id: 'hw4q4',
      title: 'HW4 — A right triangle',
      statement: 'Read a height n from 1 to 5 (reject others). Nested for loops print a triangle where row r contains exactly r stars. n=3 prints: *, **, ***.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Classic **nested loops**: the outer loop counts rows 1..n; the inner loop prints exactly row-number stars, then a println ends the row.' },
        { level: 2, label: 'Approach', text: 'Validate n (1–5). Outer: `for (int row = 1; row <= n; row++)`. Inner: `for (int col = 1; col <= row; col++) print "* "`. After the inner loop: `System.out.println();` to start the next row.' },
        { level: 3, label: 'Architecture', text: 'The key observation: the inner loop\'s bound is the OUTER loop\'s variable — `col <= row` makes row 1 print one star, row 2 print two. The println must sit in the OUTER body AFTER the inner loop completes. Nothing is hard-coded per row: total stars = n(n+1)/2 (15 for n=5) falls out of the structure.' },
        { level: 4, label: 'Skeleton', text: 'int n = in.nextInt();\nif (n < 1 || n > 5)\n    System.out.println("Invalid height");\nelse\n    for (int row = 1; row <= n; row++) {\n        for (int col = 1; col <= row; col++)\n            System.out.print("* ");\n        System.out.println();\n    }' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class RightTriangle {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();

        if (n < 1 || n > 5) {
            System.out.println("Invalid height");
        } else {
            for (int row = 1; row <= n; row++) {
                for (int col = 1; col <= row; col++) {
                    System.out.print("* ");
                }
                System.out.println();
            }
        }
    }
}`,
        explanation: 'The inner bound depends on the outer variable: col <= row. Row r therefore prints r stars, and the println after the inner loop moves to the next line. n=3 traces rows 1,2,3 → 1+2+3 stars; n=0 or 6 is rejected before any loop runs.',
      },
    },
    {
      id: 'hw4q5',
      title: 'HW5 — Tracing loop control',
      statement: 'Predict snippet A and B without running them. A: a for loop summing with continue at 2 and break at 5. B: nested loops with `continue outer` when c == 2, counting visits. Also: what changes if `continue outer` becomes `break outer`?',
      hints: [
        { level: 1, label: 'Nudge', text: 'Trace **value by value**: for each i, decide whether continue skips it, break stops everything, or the work executes. For B, track r and c through the grid.' },
        { level: 2, label: 'Approach', text: 'A: i=1 add; i=2 continue (skips add); i=3,4 add; i=5 break before adding → 1+3+4. B: each row runs c=1 (count), c=2 (continue outer → skip rest of row), c never reaches 3 → 1 count per row × 3 rows = 3.' },
        { level: 3, label: 'Architecture', text: 'A: continue jumps to the UPDATE then the condition — the loop survives; break kills the loop on the spot. Order matters: the i==2 check precedes the i==5 check in the body, so 2 is skipped before 5 stops everything. B: `continue outer` abandons the current ROW — c=2 hops straight to the outer update (row++). With `break outer` instead, the whole grid stops at row 1, col 2 — count would be just 1.' },
        { level: 4, label: 'Skeleton', text: '// A: total = 1 + 3 + 4 = 8\n// B: 3 (one visit per row)\n// B with break outer: 1' },
      ],
      answer: {
        code:
`// Snippet A — total is 8
int total = 0;
for (int i = 1; i <= 6; i++) {
    if (i == 2) continue;   // skip adding 2
    if (i == 5) break;      // stop before adding 5
    total += i;             // executes for 1, 3, 4
}
System.out.println(total);  // 8

// Snippet B — count is 3
int count = 0;
outer:
for (int r = 1; r <= 3; r++) {
    for (int c = 1; c <= 3; c++) {
        if (c == 2) continue outer;   // abandon this row
        count++;                      // only c == 1 ever counts
    }
}
System.out.println(count);  // 3

// If continue outer becomes break outer:
// the loops stop entirely at r=1, c=2 → count is 1`,
        explanation: 'A: the two guards order the trace — 2 is skipped, then 5 breaks, so only 1, 3, 4 accumulate: 8. B: continue outer throws away the rest of each row at c=2, so c=3 never runs and each row contributes exactly 1 visit: 3 total. Replacing it with break outer ends BOTH loops at the first c=2 — count would be 1.',
      },
    },
  ],
};
