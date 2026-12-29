// Tutorial Guide — aggregated.
// Tutorial 2 + Lab 2 live in this file; other chapters in separate modules.
import { homeworkCh3, homeworkCh4 } from './tutorials-ch34.js';
import { tutorial3, tutorial4, lab3, lab4 } from './tutorials-ch34b.js';
import { tutorial5, lab5 } from './tutorials-ch5.js';
import { tutorial6, lab6, tutorial7, lab7 } from './tutorials-ch67.js';
import { tutorial8, lab8, tutorial9, lab9, tutorial10, lab10 } from './tutorials-ch810.js';

export const tutorialsData = [
  {
    id: 'tutorial2',
    title: 'Tutorial 2 — Java Fundamentals',
    subtitle: 'Output, corrections, declarations, and two small programs.',
    questions: [
      // ---------------- T2 Q1
      {
        id: 't2q1',
        title: 'Q1 — Faculty banner',
        statement: 'Display the sentence "Faculty of Computer Science and Information Technology." (a) in one line using multiple Java statements; (b) in multiple lines using one Java statement.',
        hints: [
          { level: 1, label: 'Nudge', text: 'Part (a): multiple `System.out.print` statements keep printing on the **same line**. Part (b): one `println` can hold the entire sentence **including the `\\n` escape character** where you want line breaks.' },
          { level: 2, label: 'Approach', text: '(a) Split the sentence into chunks and print each chunk with `print` — only the last one needs `println` to end the line. (b) Build one string containing the whole sentence and insert `\\n` at each place the text should wrap.' },
          { level: 3, label: 'Architecture', text: 'No variables or input needed — this is pure output. Data flow: the string literals flow straight to `System.out`. For (b) remember `\\n` is written **inside** the quotes, and `print` vs `println` decides where the cursor ends up.' },
          { level: 4, label: 'Skeleton', text: '(a)\nSystem.out.print("Faculty of ");\nSystem.out.print("…");\nSystem.out.println("…");\n\n(b)\nSystem.out.print("Faculty of Computer Science\\nand Information Technology.");\n// one statement, \\n does the line-wrapping' },
        ],
        answer: {
          code:
`// (a) One line, multiple statements
System.out.print("Faculty of ");
System.out.print("Computer Science ");
System.out.print("and Information ");
System.out.println("Technology.");

// (b) Multiple lines, one statement
System.out.print("Faculty of Computer Science\\nand Information Technology.");`,
          explanation: 'Each `print` leaves the cursor where it stopped, so consecutive prints build one line; the final `println` moves to the next line. For (b), `\\n` inserts real line breaks inside a single string, so one statement spans several output lines. Either `print` or `println` works for (b) — the escapes, not the method, create the breaks.',
        },
      },
      // ---------------- T2 Q2
      {
        id: 't2q2',
        title: 'Q2 — Print "SDN"',
        statement: 'Write a Java statement that prints: "SDN" - Software-defined networking',
        hints: [
          { level: 1, label: 'Nudge', text: 'The output contains characters that have special meaning **inside** a string literal: the double quote. How do you print a quote when quotes mark the string itself?' },
          { level: 2, label: 'Approach', text: 'Use the escape character `\\"` wherever a literal double quote must appear inside the string. Everything else is a plain `println` of one literal.' },
          { level: 3, label: 'Architecture', text: 'One statement, one string literal, no variables: `System.out.println("\\"SDN\\" - Software-defined networking");`. The backslash tells Java "the next character is literal, not a string delimiter".' },
          { level: 4, label: 'Skeleton', text: 'System.out.println("\\"SDN\\" - Software-defined networking");' },
        ],
        answer: {
          code: 'System.out.println("\\"SDN\\" - Software-defined networking");',
          explanation: 'The `\\"` escape prints an actual double-quote character. Without the backslashes, the quote after `(` would close the string early and the rest would be a syntax error. Escapes like `\\n`, `\\t`, `\\\\` and `\\"` are exactly the special characters from the output notes.',
        },
      },
      // ---------------- T2 Q3
      {
        id: 't2q3',
        title: 'Q3 — Correct four broken statements',
        statement: 'Correct the errors:\n(a) System.Println("Java Programming");\n(b) System.in.println("Introduction to Java!")\n(c) System.out.println("\\t is the horizontal tab character");\n(d) system.out.println("Java is case sensitive!");',
        hints: [
          { level: 1, label: 'Nudge', text: 'Java is **case-sensitive** and its class/member names are exact. Check the capitalisation of every word, which object you are calling (in vs out), and whether each statement ends with a semicolon.' },
          { level: 2, label: 'Approach', text: '(a) `Println` → `println`. (b) `System.in` → `System.out`, and add the missing `;`. (c) The string contains `\\t`, which prints a **tab**, not the text "\\t" — to display the two characters, escape the backslash. (d) `system` → `System`.' },
          { level: 3, label: 'Architecture', text: 'The pattern to verify on every output call: class `System` (capital S), member `out` (lowercase), method `println` (lowercase l\'s, capital... none — all lowercase after `print`), string in double quotes, statement ends with `;`. For (c): inside a literal, `\\t` = tab, `\\\\` = one backslash, so "\\\\t" displays backslash-t as text.' },
          { level: 4, label: 'Skeleton', text: '(a) System.out.println("Java Programming");\n(b) System.out.println("Introduction to Java!");\n(c) System.out.println("\\\\t is the horizontal tab character");\n(d) System.out.println("Java is case sensitive!");' },
        ],
        answer: {
          code:
`// (a) method name was capitalised — Java is case-sensitive
System.out.println("Java Programming");

// (b) println belongs to System.out (output), not System.in; plus the missing semicolon
System.out.println("Introduction to Java!");

// (c) \\t is an escape — to SHOW it, escape the backslash itself
System.out.println("\\\\t is the horizontal tab character");

// (d) the class is System, not system
System.out.println("Java is case sensitive!");`,
          explanation: 'Four different failure modes, one per line: wrong case (`Println`, `system`), wrong object (`System.in` is input — printing needs `System.out`), missing semicolon, and an escape that fires instead of displaying. Each fix is small, but each error would stop compilation.',
        },
      },
      // ---------------- T2 Q4
      {
        id: 't2q4',
        title: 'Q4 — Declarations',
        statement: 'Write statements for each: (a) a variable for a matric number; (b) a variable for the value of π; (c) initialise M with false; (d) initialise P with 8800000000; (e) initialise letter with U; (f) a constant PRO with the value "Java".',
        hints: [
          { level: 1, label: 'Nudge', text: 'For each item ask two questions: what **type** fits the value (text? decimal? true/false? huge integer? single char?), and is it a variable or a **constant** (`final`)?' },
          { level: 2, label: 'Approach', text: '(a) matric numbers contain letters — String. (b) π has decimals — double (the question notes π = Math.PI). (c) false — boolean. (d) 8.8 billion exceeds int\'s ~2.1 billion limit — long, and integer literals that big need the `L` suffix. (e) a single character U — char, single quotes. (f) constant — final, and by convention the name in ALL_CAPS.' },
          { level: 3, label: 'Architecture', text: 'Declarations only — no Scanner, no computation. Follow the lecture convention: meaningful lowercase camelCase names for variables, ALL_CAPS for constants. The long literal `8800000000L` matters: without the L, the compiler reads 8800000000 as a plain int literal and refuses, because it does not fit.' },
          { level: 4, label: 'Skeleton', text: 'String matricNo;\ndouble pi;\nboolean M = false;\nlong P = 8800000000L;\nchar letter = \'U\';\nfinal String PRO = "Java";' },
        ],
        answer: {
          code:
`String matricNo;                  // (a) matric number contains letters and digits
double pi;                        // (b) pi has a fractional part
boolean M = false;                // (c)
long P = 8800000000L;             // (d) 8.8 billion — beyond int's range, needs long + L
char letter = 'U';                // (e) single character, single quotes
final String PRO = "Java";        // (f) constant — final + ALL_CAPS by convention`,
          explanation: 'The whole question is type-matching. The traps: P needs `long` with the `L` suffix (int overflows around 2,147,483,647), letter uses single quotes as a char, and PRO combines `final` with the String type since its value is text.',
        },
      },
      // ---------------- T2 Q5
      {
        id: 't2q5',
        title: 'Q5 — Correct five broken snippets',
        statement: 'Correct the errors in five snippets involving constants, String literals, increment, printf and Scanner.',
        hints: [
          { level: 1, label: 'Nudge', text: 'Go snippet by snippet. (a) can a `final` variable be reassigned — and should it hold "32.5" as text? (b) is `string` a type, and which quotes? (c) what does `++num++` even mean on an **uninitialised** variable? (d) does `%f` accept an int? (e) which stream does Scanner read from?' },
          { level: 2, label: 'Approach', text: '(a) A final double must be `32.5` (a number, not a String), and the `+= 10` reassignment is illegal — delete it. (b) The type is `String` with a capital S, and the literal needs double quotes: `"Summary"`. (c) num is never given a value, and `++num++` is not valid syntax — initialise and use plain `num++` or `++num`, then assign to a declared `num1`. (d) Pass a double to %f: `3000.0`, or cast `(double) num`. (e) `new Scanner(System.in)`.' },
          { level: 3, label: 'Architecture', text: 'Five independent fixes, each testing one concept: (a) constants + type matching, (b) String vs char quotes, (c) initialisation before use and the one-at-a-time rule for ++, (d) printf placeholder/type agreement, (e) input stream vs output stream. Fix the type first, then the syntax, then the logic.' },
          { level: 4, label: 'Skeleton', text: '(a) final double AMOUNT = 32.5;\n(b) String chapter = "Summary";\n(c) int num = 0; int num1; num++; num1 = num;\n(d) System.out.printf("%4.2f\\n", (double) num);\n(e) Scanner keyboard = new Scanner(System.in);' },
        ],
        answer: {
          code:
`// (a) a final variable holds a number and can never be reassigned
final double AMOUNT = 32.5;
System.out.println("The amount is " + AMOUNT);

// (b) String type, double-quoted literal
String chapter = "Summary";
System.out.println(chapter);

// (c) initialise before use; one ++ at a time
int num = 0;
int num1;
num++;
num1 = num;

// (d) give %f a floating-point value
int num2 = 3000;
System.out.printf("%4.2f\\n", (double) num2);

// (e) Scanner reads from System.in
String contact;
Scanner keyboard = new Scanner(System.in);
contact = keyboard.nextLine();`,
          explanation: 'Snippet (a) has two errors — the String "32.5" does not fit a double, and `AMOUNT += 10` violates final. (b) fixes both the type spelling and the quotes. (c) shows that ++ needs an initialised variable and cannot stack. (d) demonstrates the printf rule: %f demands a double, so cast the int. (e) is the classic out/in swap.',
        },
      },
      // ---------------- T2 Q6
      {
        id: 't2q6',
        title: 'Q6 — Circumference of a circle',
        statement: 'Write a Java program that prints the circumference of a circle. The input is the diameter. Display the result in three decimal places. (π = Math.PI)',
        hints: [
          { level: 1, label: 'Nudge', text: 'Circumference = π × diameter. You need: read a `double` diameter with Scanner, multiply by `Math.PI`, and print with **three** decimal places.' },
          { level: 2, label: 'Approach', text: 'Declare `double diameter`, read with `keyboard.nextDouble()`, compute `circumference = Math.PI * diameter`, then `System.out.printf("Circumference: %.3f\\n", circumference)` — the `.3` is the three-decimal requirement.' },
          { level: 3, label: 'Architecture', text: 'Input → compute → output, in that order. Data flow: keyboard → diameter (double) → arithmetic with Math.PI → printf. No casting is needed — Math.PI is already a double, so the whole expression is decimal. The format `%.3f` rounds to 3 places for display without touching the stored value.' },
          { level: 4, label: 'Skeleton', text: 'Scanner keyboard = new Scanner(System.in);\nSystem.out.print("Enter diameter: ");\ndouble diameter = keyboard.nextDouble();\ndouble circumference = Math.PI * diameter;\nSystem.out.printf("Circumference: %.3f\\n", circumference);' },
        ],
        answer: {
          code:
`import java.util.Scanner;

public class Circumference {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);

        System.out.print("Enter the diameter: ");
        double diameter = keyboard.nextDouble();

        double circumference = Math.PI * diameter;

        System.out.printf("Circumference: %.3f\\n", circumference);
    }
}`,
          explanation: 'A straight input → compute → output program. diameter is a double because user input like 7.5 should work. `Math.PI * diameter` stays in double arithmetic, so nothing is truncated. `%.3f` fulfils the three-decimal requirement — printf rounds for display, while the variable keeps full precision. This is also a complete program skeleton (class + main) since Q6 asks for a "program", not just statements.',
        },
      },
      // ---------------- T2 Q7
      {
        id: 't2q7',
        title: 'Q7 — Inches to meters',
        statement: 'Write a Java program that converts inches to meters. (1 inch = 2.54 centimeters.) Print the output in two decimal places.',
        hints: [
          { level: 1, label: 'Nudge', text: 'Convert inches → centimeters (× 2.54) → meters (÷ 100). Both conversions can collapse into one multiplication by 0.0254, but only if you can justify it — or just chain the two steps for clarity.' },
          { level: 2, label: 'Approach', text: 'Read `double inches`, compute `meters = inches * 2.54 / 100`, print with `%.2f`. Since 2.54 is a double, the expression is decimal division throughout — no integer-division trap.' },
          { level: 3, label: 'Architecture', text: 'Same input → compute → output shape as the circumference program. Keep the constant visible as a named value: `final double CM_PER_INCH = 2.54;` — the lecture\'s constant convention, and it documents the physics. Data flow: inches (double) → centimeters → meters → printf `%.2f`.' },
          { level: 4, label: 'Skeleton', text: 'final double CM_PER_INCH = 2.54;\nScanner keyboard = new Scanner(System.in);\ndouble inches = keyboard.nextDouble();\ndouble meters = inches * CM_PER_INCH / 100;\nSystem.out.printf("%.2f\\n", meters);' },
        ],
        answer: {
          code:
`import java.util.Scanner;

public class InchesToMeters {
    public static void main(String[] args) {
        final double CM_PER_INCH = 2.54;

        Scanner keyboard = new Scanner(System.in);

        System.out.print("Enter length in inches: ");
        double inches = keyboard.nextDouble();

        double meters = inches * CM_PER_INCH / 100;

        System.out.printf("%.2f meters\\n", meters);
    }
}`,
          explanation: 'The conversion constant is declared `final` per the course convention for fixed values (ALL_CAPS name). Because CM_PER_INCH is a double, `inches * 2.54 / 100` is decimal arithmetic end to end — divide by 100 only after multiplying. `%.2f` satisfies the two-decimal requirement.',
        },
      },
    ],
  },
  // ================= LAB 2 =================
  {
    id: 'lab2',
    title: 'Lab 2 — Java Fundamentals',
    subtitle: 'Five full programs: formulas, randomness, and digit work.',
    questions: [
      // ---------------- L2 Q1
      {
        id: 'l2q1',
        title: 'Q1 — Fahrenheit to Celsius',
        statement: 'Write a program that converts temperature in degrees Fahrenheit to degrees Celsius, displayed in two decimal places. Celsius = (Fahrenheit − 32) / 1.8',
        hints: [
          { level: 1, label: 'Nudge', text: 'The formula is given — your job is just to feed it input and format the output. Which Scanner method reads a temperature like 98.6?' },
          { level: 2, label: 'Approach', text: 'Read `double fahrenheit`, apply the formula exactly — order matters: subtract 32 first, then divide by 1.8 — and print with `%.2f`.' },
          { level: 3, label: 'Architecture', text: 'Input → compute → output. Both 32 and 1.8 interact with a double, so the arithmetic is decimal throughout and no cast is needed. If you typed the formula as `(fahrenheit - 32) / 1.8` the parentheses are doing real work — without them, division-by-1.8 would happen before the subtraction (well, `-`/`/` are actually left-to-right equal precedence — but the parentheses make the intent unambiguous).' },
          { level: 4, label: 'Skeleton', text: 'double fahrenheit = keyboard.nextDouble();\ndouble celsius = (fahrenheit - 32) / 1.8;\nSystem.out.printf("%.2f\\n", celsius);' },
        ],
        answer: {
          code:
`import java.util.Scanner;

public class FahrenheitToCelsius {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);

        System.out.print("Enter temperature in Fahrenheit: ");
        double fahrenheit = keyboard.nextDouble();

        double celsius = (fahrenheit - 32) / 1.8;

        System.out.printf("%.2f degrees Celsius\\n", celsius);
    }
}`,
          explanation: 'The formula maps one-to-one onto Java with no surprises: fahrenheit is a double, so `− 32` and `/ 1.8` stay in decimal arithmetic. The parentheses group the subtraction first, matching the given formula exactly, and `%.2f` delivers the two-decimal display.',
        },
      },
      // ---------------- L2 Q2
      {
        id: 'l2q2',
        title: 'Q2 — Car loan monthly payment',
        statement: 'Calculate the monthly payment for a car loan. Inputs: P (price), D (down payment), R (interest rate in %), Y (duration in years). M = (P − D) × (1 + R×Y/100) / (Y × 12). Output the monthly payment in two decimal places.',
        hints: [
          { level: 1, label: 'Nudge', text: 'Four inputs this time — four Scanner reads (and four prompts so the user knows what to type). The formula is given; translate it term by term.' },
          { level: 2, label: 'Approach', text: 'Read P, D as doubles and R, Y as... careful: R could be 3.5 (%), so double; Y can be int but keeping everything double avoids casting drama. Compute `(P - D) * (1 + R * Y / 100) / (Y * 12)` and printf `%.2f`.' },
          { level: 3, label: 'Architecture', text: 'Input (4 reads, with prompts) → compute (one expression — sub-expressions grouped to mirror the formula: `(P − D)` the financed amount, `(1 + R*Y/100)` the interest factor, `(Y * 12)` the number of months) → output. Writing the three sub-results as separate variables makes the formula readable and each step checkable.' },
          { level: 4, label: 'Skeleton', text: 'double P = keyboard.nextDouble();\ndouble D = keyboard.nextDouble();\ndouble R = keyboard.nextDouble();\ndouble Y = keyboard.nextDouble();\ndouble M = (P - D) * (1 + R * Y / 100) / (Y * 12);\nSystem.out.printf("%.2f\\n", M);' },
        ],
        answer: {
          code:
`import java.util.Scanner;

public class CarLoan {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);

        System.out.print("Enter price of car: ");
        double P = keyboard.nextDouble();
        System.out.print("Enter down payment: ");
        double D = keyboard.nextDouble();
        System.out.print("Enter interest rate (%): ");
        double R = keyboard.nextDouble();
        System.out.print("Enter loan duration (years): ");
        double Y = keyboard.nextDouble();

        double M = (P - D) * (1 + R * Y / 100) / (Y * 12);

        System.out.printf("Monthly payment: %.2f\\n", M);
    }
}`,
          explanation: 'Four prompts in input order, then the formula translated with each bracketed group preserved: `(P − D)` is the amount financed, `(1 + R*Y/100)` converts the percentage rate into a total multiplier, `(Y * 12)` converts years to months. Keeping every variable double means `R * Y / 100` never triggers integer division, and `%.2f` formats money to two decimals.',
        },
      },
      // ---------------- L2 Q3
      {
        id: 'l2q3',
        title: 'Q3 — Three random numbers',
        statement: 'Generate three random numbers in the range 10 to 50. Display the three numbers, their sum, and the average (two decimal places).',
        hints: [
          { level: 1, label: 'Nudge', text: 'The range formula from the notes: `nextInt(max − min + 1) + min`. Three numbers means calling it three times — or thinking about what stays the same each call.' },
          { level: 2, label: 'Approach', text: 'Generate each with `g.nextInt(41) + 10` (50 − 10 + 1 = 41 values, shifted up by 10). Add them into `sum`, then `average = sum / 3.0`. Watch the division: `sum / 3` with int sum truncates!' },
          { level: 3, label: 'Architecture', text: 'Create one `Random g`, call `nextInt(41) + 10` three times storing n1, n2, n3. Compute `sum = n1 + n2 + n3`. For the average you need two decimals, so cast: `(double) sum / 3`. Display all five values — printf `%.2f` only for the average.' },
          { level: 4, label: 'Skeleton', text: 'Random g = new Random();\nint n1 = g.nextInt(41) + 10;\nint n2 = g.nextInt(41) + 10;\nint n3 = g.nextInt(41) + 10;\nint sum = n1 + n2 + n3;\ndouble average = (double) sum / 3;\nSystem.out.printf("%.2f\\n", average);' },
        ],
        answer: {
          code:
`import java.util.Random;

public class RandomNumbers {
    public static void main(String[] args) {
        Random g = new Random();

        int n1 = g.nextInt(41) + 10;   // 10 to 50: 50 - 10 + 1 = 41 values
        int n2 = g.nextInt(41) + 10;
        int n3 = g.nextInt(41) + 10;

        int sum = n1 + n2 + n3;
        double average = (double) sum / 3;

        System.out.println("Numbers: " + n1 + " " + n2 + " " + n3);
        System.out.println("Sum: " + sum);
        System.out.printf("Average: %.2f\\n", average);
    }
}`,
          explanation: 'The range formula `nextInt(max − min + 1) + min` is the heart of the exercise: nextInt(41) covers 0–40, `+ 10` shifts it to 10–50. The average needs the cast `(double) sum / 3` — without it, integer division would truncate 113/3 to 37 instead of 37.67 — exactly the casting lesson from the notes. The numbers and sum print as ints; only the average uses `%.2f`.',
        },
      },
      // ---------------- L2 Q4
      {
        id: 'l2q4',
        title: 'Q4 — Seconds to hours, minutes, seconds',
        statement: 'Write a program that converts seconds to hours, minutes and seconds.',
        hints: [
          { level: 1, label: 'Nudge', text: 'Think about what `%` and `/` each give you: 3665 seconds = 1 hour, 1 minute, 5 seconds. Division by 60 (or 3600) counts the bigger units; modulo gives what\'s left over.' },
          { level: 2, label: 'Approach', text: '`hours = totalSeconds / 3600` — the whole hours. `minutes = (totalSeconds % 3600) / 60` — after removing hours, count whole minutes. `seconds = totalSeconds % 60` — whatever is left. Integer division is your **friend** here.' },
          { level: 3, label: 'Architecture', text: 'One input (int totalSeconds), then a cascade where each step consumes what the previous one removed: hours take 3600s chunks, minutes take 60s chunks from the remainder, the rest is seconds. Output as three labelled printlns. No doubles anywhere — this is deliberately integer arithmetic.' },
          { level: 4, label: 'Skeleton', text: 'int totalSeconds = keyboard.nextInt();\nint hours = totalSeconds / 3600;\nint minutes = (totalSeconds % 3600) / 60;\nint seconds = totalSeconds % 60;\nSystem.out.println(hours + ":" + minutes + ":" + seconds);' },
        ],
        answer: {
          code:
`import java.util.Scanner;

public class SecondsConverter {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);

        System.out.print("Enter seconds: ");
        int totalSeconds = keyboard.nextInt();

        int hours = totalSeconds / 3600;
        int minutes = (totalSeconds % 3600) / 60;
        int seconds = totalSeconds % 60;

        System.out.println(hours + " hours " + minutes + " minutes " + seconds + " seconds");
    }
}`,
          explanation: 'This problem is the modulo operator\'s reason to exist. Each line peels one unit off: `/ 3600` counts whole hours, `% 3600` keeps what hours did not consume, `/ 60` on that remainder counts whole minutes, and `% 60` leaves the final seconds. Integer division truncation — usually a trap — is exactly the behaviour wanted here.',
        },
      },
      // ---------------- L2 Q5
      {
        id: 'l2q5',
        title: 'Q5 — Random number and digit sum',
        statement: 'Generate one random number from 0 to 10000. Display the number and the sum of all its digits.',
        hints: [
          { level: 1, label: 'Nudge', text: 'How do you get the **last digit** of 4739? And once you have it, how do you chop it off so the next-last digit becomes the new last? That pair of operations, repeated, is the whole algorithm.' },
          { level: 2, label: 'Approach', text: 'Last digit: `num % 10`. Chop it: `num = num / 10`. Repeat while num > 0, adding each digit to `sum`. The loop itself is a later chapter — but you can also unroll it, since a 0–10000 number has at most 5 digits.' },
          { level: 3, label: 'Architecture', text: 'With the unrolled version: generate num with `g.nextInt(10001)` (0 to 10000 **inclusive** = 10001 values — classic off-by-one). Then digit1 = num % 10, num /= 10, digit2 = num % 10, ... five times; sum the digits. Keep the ORIGINAL number in a separate variable before destroying it, so you can still display it.' },
          { level: 4, label: 'Skeleton', text: 'int num = g.nextInt(10001);\nint original = num;\nint sum = 0;\nsum = sum + num % 10;   // 1st digit\nnum = num / 10;\nsum = sum + num % 10;   // 2nd digit\nnum = num / 10;\n// ... repeat until num is 0' },
        ],
        answer: {
          code:
`import java.util.Random;

public class DigitSum {
    public static void main(String[] args) {
        Random g = new Random();

        int num = g.nextInt(10001);   // 0 to 10000 inclusive
        int original = num;           // keep a copy to display later
        int sum = 0;

        sum = sum + num % 10;         // take last digit...
        num = num / 10;               // ...then remove it
        sum = sum + num % 10;
        num = num / 10;
        sum = sum + num % 10;
        num = num / 10;
        sum = sum + num % 10;
        num = num / 10;
        sum = sum + num % 10;         // 5th digit covers up to 10000

        System.out.println("Number: " + original);
        System.out.println("Sum of digits: " + sum);
    }
}`,
          explanation: 'Two details carry the question. First, `nextInt(10001)` — 0 to 10000 **inclusive** means 10001 possible values, and using 10000 would cap at 9999. Second, the digit-extraction pattern: `num % 10` reads the last digit, `num = num / 10` removes it — repeated 5 times because a number up to 10000 has at most 5 digits (extra passes on smaller numbers just add 0). The `original` copy exists because `num` is destroyed by the divisions. In a few weeks this collapses into a three-line while loop.',
        },
      },
    ],
  },
  homeworkCh3, homeworkCh4,
  tutorial3, lab3,
  tutorial4, lab4,
  tutorial5, lab5,
  tutorial6, lab6,
  tutorial7, lab7,
  tutorial8, lab8,
  tutorial9, lab9,
  tutorial10, lab10,
];
