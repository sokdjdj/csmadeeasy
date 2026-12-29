// Study notes — aggregated by week.
// Chapter 2 lives in this file; chapters 3–10 in their own modules.
import { week3 } from './notes-ch3.js';
import { week4 } from './notes-ch4.js';
import { week5 } from './notes-ch5.js';
import { week6 } from './notes-ch6.js';
import { week7 } from './notes-ch7.js';
import { week8 } from './notes-ch8.js';
import { week9 } from './notes-ch9.js';
import { week10 } from './notes-ch10.js';

export const notesData = [
  {
    id: 'week2',
    week: 2,
    title: 'Java Fundamentals',
    subtitle: 'The eight building blocks every Java program is written from: variables, operators, casting, strings, input, output, comments, and randomness.',
    chapters: [
      {
        id: 'ch2',
        title: 'Java Fundamentals',
        topics: [
          // -------------------------------------------------- 1. Variables
          {
            id: 'ch2-variables',
            title: 'Variables & Constants',
            goal: 'Understand what a variable really is, how to name it, and the difference between a variable and a constant.',
            blocks: [
              { t: 'p', text: 'A **variable** is a named storage location in memory that holds one value at a time. Think of it as a labelled box: the label is the name, the box size is the type, and the contents are the value.' },
              { t: 'callout', kind: 'key', title: 'The mental model', text: '**label + box + contents** = name + type + value. Change the contents any time — the label and box stay the same.' },
              { t: 'h', text: 'Declaring and initialising' },
              { t: 'p', text: 'Declaring creates the box. Initialising puts something in it. You can do both in one statement:' },
              { t: 'code', caption: 'Declaration vs initialisation', code:
`int number;              // declaration — box created, empty
double speed = 2.6;      // declare + initialise in one step
boolean status;          // true or false only
char letter = 'A';       // single quote for a single character` },
              { t: 'h', text: 'Identifier rules — what makes a legal name' },
              { t: 'list', items: [
                'May contain letters, digits (0–9), and the underscore `_`',
                'Cannot **begin with a digit** — `2fast` is illegal, `fast2` is fine',
                'Cannot contain spaces (`my score` ✗) or be a **reserved word** (`int`, `class`, `final` ✗)',
                'Java is **case-sensitive**: `Total` and `total` are two different variables',
              ]},
              { t: 'callout', kind: 'tip', title: 'Convention (not a rule)', text: 'Variable names start with a **lowercase letter** and use camelCase for multi-word names: `monthlyPayment`, `studentCount`. Meaningful names make programs self-explanatory.' },
              { t: 'h', text: 'Constants — boxes that never change' },
              { t: 'p', text: 'A **constant** is declared with the `final` keyword. It must be given a value, and that value is locked forever — the compiler raises an error if you try to change it.' },
              { t: 'code', caption: 'Constants', code:
`final int MIN = 0;
final int MAX = 100;
MIN = 5;   // compile error: cannot assign a value to final variable` },
              { t: 'callout', kind: 'key', title: 'Why constants exist', text: 'They give magic numbers a **name** (`MAX` instead of `100` scattered everywhere) and guarantee the value can never drift by accident.' },
              { t: 'p', text: 'Convention: constant names are written in **ALL_CAPS** with underscores: `MAX_VALUE`, `TAX_RATE`.' },
              { t: 'p', text: 'Java\'s basic built-in types for characters, integers and floating-point numbers are called **primitive types** — `int`, `double`, `char`, `boolean` are the four you will use most in this course.' },
              { t: 'quiz', quizId: 'quiz-ch2-variables', title: 'Pop Quiz — Variables & Constants', questions: [
                {
                  type: 'mcq', prompt: 'Which of these is a valid Java variable name?',
                  options: ['2ndPlace', 'my total', '_count', 'final'],
                  answer: 2,
                  explain: 'Identifiers may contain letters, digits and underscore, but cannot begin with a digit, contain spaces, or be a reserved word. `_count` follows all the rules.',
                },
                {
                  type: 'mcq', prompt: 'What does the compiler do if you assign a new value to a `final` variable?',
                  options: ['Allows it silently', 'Issues a compile error', 'Converts it back to a normal variable', 'Rounds the value'],
                  answer: 1,
                  explain: 'A `final` variable holds one value for its entire existence. Reassigning it is a compile-time error — this is the whole point of constants.',
                },
                {
                  type: 'truefalse', prompt: 'In Java, `Total` and `total` refer to the same variable.',
                  options: ['True', 'False'],
                  answer: 1,
                  explain: 'Java is case-sensitive, so `Total` and `total` are two completely different identifiers.',
                },
                {
                  type: 'error', prompt: 'Spot the problem:',
                  code: 'char grade = "A";',
                  options: [
                    'char cannot be initialised',
                    'Double quotes make a String, not a char — use single quotes',
                    'A is not a valid character',
                    'Nothing is wrong',
                  ],
                  answer: 1,
                  explain: 'Single quotes are for `char` (one character), double quotes are for `String` (text of any length). `"A"` is a String and will not fit in a char variable.',
                },
                {
                  type: 'mcq', prompt: 'Which statement about primitive types is correct?',
                  options: [
                    'boolean can hold 0, 1, or 2',
                    'double stores a single character',
                    'int stores whole numbers, double stores floating-point numbers',
                    'char stores true or false',
                  ],
                  answer: 2,
                  explain: '`int` is for integers, `double` for floating-point values, `char` for a single character, `boolean` for only true/false.',
                },
              ]},
            ],
          },
          // -------------------------------------------------- 2. Operators
          {
            id: 'ch2-operators',
            title: 'Operators',
            goal: 'Use arithmetic operators correctly, respect precedence, and never confuse prefix with postfix increment.',
            blocks: [
              { t: 'p', text: 'An **operator** is a symbol that performs an operation on **operands** (the values being operated on). You already know the most important one: `=` stores the right-hand value into the left-hand variable.' },
              { t: 'table', head: ['Operator', 'Meaning', 'Example', 'Result'], rows: [
                ['`+` `−` `*`', 'add, subtract, multiply', '`3 * 4`', '12'],
                ['`/`', 'divide', '`20 / 6` (ints)', '3 — see integer division below'],
                ['`%`', 'modulo — the **remainder**', '`20 % 6`', '2'],
                ['`=`', 'assign value to variable', '`x = 5;`', 'x holds 5'],
                ['`+=` `−=` `*=` `/=` `%=`', 'compute and assign', '`x += 5;`', 'same as `x = x + 5;`'],
              ]},
              { t: 'callout', kind: 'key', title: 'Integer division trap', text: 'When **both** operands are `int`, Java performs integer division and **discards the decimal part**. `7 / 2` is `3`, not `3.5`. At least one `double` operand is needed for a decimal result (next topic: casting).' },
              { t: 'h', text: 'Precedence — who goes first' },
              { t: 'p', text: 'Java evaluates expressions by fixed **precedence rules** — multiplication before addition, and so on. **Parentheses override everything**: wrap any sub-expression you want evaluated first.' },
              { t: 'code', caption: 'Precedence and parentheses', code:
`int a = 2 + 3 * 4;        // 14, not 20 — * before +
int b = (2 + 3) * 4;      // 20 — parentheses win
answer = 20 % 6;          // 2 — remainder of 20 / 6` },
              { t: 'h', text: '++ and −− : the classic exam trap' },
              { t: 'p', text: 'Both add or subtract 1, but **when** the value is used differs:' },
              { t: 'list', items: [
                '**Postfix** `number++` — use the *current* value in this statement, then increment. "Use, then add."',
                '**Prefix** `++number` — increment first, then use the new value in this statement. "Add, then use."',
              ]},
              { t: 'code', caption: 'Postfix vs prefix', code:
`int number = 5;
int a = number++;   // a gets 5, number becomes 6 (use, then add)

int number2 = 5;
int b = ++number2;  // number2 becomes 6 first, b gets 6 (add, then use)` },
              { t: 'callout', kind: 'tip', title: 'Study shortcut', text: 'The position of `++` tells you **when** it happens: `number++` — the ++ is *late*, so the increment is late (after use). `++number` — the ++ is *early*, so the increment is early (before use).' },
              { t: 'quiz', quizId: 'quiz-ch2-operators', title: 'Pop Quiz — Operators', questions: [
                {
                  type: 'output', prompt: 'What is the value of answer?',
                  code: 'int answer = 20 % 6;',
                  options: ['3', '2', '3.33', '0'],
                  answer: 1,
                  explain: '`%` is the modulo operator — it gives the **remainder** of 20 ÷ 6. 20 = 3×6 + 2, so the remainder is 2.',
                },
                {
                  type: 'output', prompt: 'What does this print?',
                  code: 'int a = 2 + 3 * 4;\nSystem.out.println(a);',
                  options: ['20', '14', '24', '9'],
                  answer: 1,
                  explain: 'Multiplication has higher precedence than addition, so 3 * 4 = 12 first, then 2 + 12 = 14. Parentheses `(2 + 3) * 4` would give 20.',
                },
                {
                  type: 'output', prompt: 'What does this print?',
                  code: 'int number = 5;\nint a = number++;\nSystem.out.println(a + " " + number);',
                  options: ['5 5', '5 6', '6 6', '6 5'],
                  answer: 1,
                  explain: 'Postfix `number++` uses the current value (5) for `a`, then increments `number` to 6. So a=5, number=6.',
                },
                {
                  type: 'output', prompt: 'What does this print?',
                  code: 'int number = 5;\nint b = ++number;\nSystem.out.println(b + " " + number);',
                  options: ['5 6', '6 6', '5 5', '6 5'],
                  answer: 1,
                  explain: 'Prefix `++number` increments first (number becomes 6), then uses the new value, so b=6 and number=6.',
                },
                {
                  type: 'mcq', prompt: 'Which statement is equivalent to `x += 5;`?',
                  options: ['x == 5;', 'x = x + 5;', 'x = 5;', 'x + 5 = x;'],
                  answer: 1,
                  explain: 'The compound assignment `+=` means "add the right side to the variable and store it back". The same pattern applies to `-=`, `*=`, `/=` and `%=`.',
                },
                {
                  type: 'output', prompt: 'What does this print?',
                  code: 'int result = 7 / 2;\nSystem.out.println(result);',
                  options: ['3.5', '3', '4', 'compile error'],
                  answer: 1,
                  explain: 'Both operands are int, so Java performs integer division: the decimal part is discarded and 7 / 2 is 3.',
                },
              ]},
            ],
          },
          // -------------------------------------------------- 3. Type casting
          {
            id: 'ch2-casting',
            title: 'Type Casting',
            goal: 'Convert between int and double on purpose, and know exactly when Java does it for you.',
            blocks: [
              { t: 'p', text: '**Type casting** converts a value of one type into a value of another type. The everyday example: you want `8 / 3` to be a real number, not the truncated `2`.' },
              { t: 'code', caption: 'The canonical example', code:
`int a = 8, b = 3;
double answer;

answer = a / b;              // 2.0  — division happens in int FIRST
answer = a / (double) b;     // 2.6666… — b becomes 3.0, so division is decimal` },
              { t: 'callout', kind: 'key', title: 'Read it right-to-left', text: 'In `a / (double) b`, the cast `(double) b` happens **before** the division — that\'s why parentheses matter. `a / (double) b` is **not** the same as `(double) (a / b)`, which would cast after the damage is done.' },
              { t: 'h', text: 'Widening is automatic, narrowing needs a cast' },
              { t: 'list', items: [
                '**int → double** happens silently: `double d = 5;` stores 5.0. Small box into a big box — always safe.',
                '**double → int** requires an explicit cast: `int i = (int) 2.9;` — and it **truncates** (chops the decimals), giving 2, not 3. Java never rounds here.',
              ]},
              { t: 'callout', kind: 'warning', title: 'Truncation, not rounding', text: '`(int) 2.9` is `2`. `(int) −2.9` is `−2` (towards zero, not down). If you want actual rounding, that is a later chapter.' },
              { t: 'quiz', quizId: 'quiz-ch2-casting', title: 'Pop Quiz — Type Casting', questions: [
                {
                  type: 'output', prompt: 'What is stored in answer?',
                  code: 'int a = 8, b = 3;\ndouble answer = a / b;',
                  options: ['2.6666', '2', '2.0', '3.0'],
                  answer: 2,
                  explain: 'Both a and b are int, so integer division gives 2 first; only then is it widened to the double 2.0. The decimals are lost before the double ever sees them.',
                },
                {
                  type: 'output', prompt: 'What is stored in answer?',
                  code: 'int a = 8, b = 3;\ndouble answer = a / (double) b;',
                  options: ['2.0', '2.6666…', '2', 'compile error'],
                  answer: 1,
                  explain: 'The cast promotes b to 3.0 before dividing, so 8 / 3.0 is true decimal division: 2.666….',
                },
                {
                  type: 'output', prompt: 'What is stored in x?',
                  code: 'double d = 9.7;\nint x = (int) d;',
                  options: ['10', '9', '9.7', 'compile error'],
                  answer: 1,
                  explain: 'Casting double to int truncates towards zero — the decimal part is simply chopped off. 9.7 becomes 9; it does not round to 10.',
                },
                {
                  type: 'truefalse', prompt: 'This compiles and runs without a cast: `int x = 3.5;`',
                  options: ['True', 'False'],
                  answer: 1,
                  explain: 'Storing a double into an int risks losing data, so Java demands an explicit `(int)` cast. Without it, this is a compile error.',
                },
                {
                  type: 'mcq', prompt: 'Why does `double d = 5;` compile without a cast?',
                  options: [
                    'Because 5 is a double',
                    'Because int → double widening is safe and automatic',
                    'Because double can store integers exactly',
                    'It does not compile',
                  ],
                  answer: 1,
                  explain: 'Every int fits inside a double without losing information, so Java converts it silently. The reverse direction can lose data, which is why it needs the explicit cast.',
                },
              ]},
            ],
          },
          // -------------------------------------------------- 4. String
          {
            id: 'ch2-string',
            title: 'Strings',
            goal: 'Store text, join it with +, and never confuse String with char again.',
            blocks: [
              { t: 'p', text: 'A **String** is a sequence of characters treated as a single value. Unlike `char`, which holds exactly one character, a String can hold anything from zero characters (`""`) to whole sentences.' },
              { t: 'code', caption: 'Declaration and concatenation', code:
`String topic = "Object-oriented Programming";  // double quotes
String firstName = "Alan", lastName = "Turing";

String fullname = firstName + " " + lastName;   // "Alan Turing"` },
              { t: 'callout', kind: 'key', title: 'The + operator is overloaded', text: 'With numbers, `+` adds. With Strings, `+` **concatenates** (glues together). If one side is a String and the other a number, the number is converted to text and glued on: `"Score: " + 95` gives `"Score: 95"`.' },
              { t: 'callout', kind: 'warning', title: 'String vs char', text: '`\'A\'` (single quotes) is a **char** — one character. `"A"` (double quotes) is a **String** of length one. They are different types, and mixing them up is a classic compile error.' },
              { t: 'quiz', quizId: 'quiz-ch2-string', title: 'Pop Quiz — Strings', questions: [
                {
                  type: 'output', prompt: 'What does this print?',
                  code: 'String a = "CS";\nString b = a + "Made" + "Easy";\nSystem.out.println(b);',
                  options: ['CS Made Easy', 'CSMadeEasy', 'MadeEasy', 'compile error'],
                  answer: 1,
                  explain: 'String + String concatenates with nothing added in between, so the pieces glue directly into "CSMadeEasy" — spaces only appear if you put them in the quotes.',
                },
                {
                  type: 'output', prompt: 'What does this print?',
                  code: 'System.out.println("Sum: " + 2 + 3);',
                  options: ['Sum: 5', 'Sum: 23', '5', 'compile error'],
                  answer: 1,
                  explain: 'Evaluation is left to right: "Sum: " + 2 becomes the String "Sum: 2", then + 3 appends 3, giving "Sum: 23". To get 5, force the arithmetic first: "Sum: " + (2 + 3).',
                },
                {
                  type: 'error', prompt: 'Spot the error:',
                  code: "String chapter = 'Summary';",
                  options: [
                    'Summary is a reserved word',
                    'String must be written in lowercase',
                    'Single quotes — String literals need double quotes',
                    'Nothing is wrong',
                  ],
                  answer: 2,
                  explain: 'Single quotes are only for a single char. String literals use double quotes: String chapter = "Summary";',
                },
                {
                  type: 'truefalse', prompt: 'A String can store a single character, but a char cannot store two characters.',
                  options: ['True', 'False'],
                  answer: 0,
                  explain: 'A String of length 1 like "A" is perfectly legal; a char holds exactly one character by definition.',
                },
                {
                  type: 'mcq', prompt: 'What is `""` (double quote, double quote)?',
                  options: ['A compile error', 'An empty String', 'An empty char', 'A null value'],
                  answer: 1,
                  explain: 'It is the empty String — a String containing zero characters. A valid value, distinct from null (no String at all).',
                },
              ]},
            ],
          },
          // -------------------------------------------------- 5. Console input
          {
            id: 'ch2-input',
            title: 'Console Input — Scanner',
            goal: 'Read numbers and text from the keyboard with the right Scanner method for each type.',
            blocks: [
              { t: 'p', text: 'The **Scanner** class reads typed input. Using it is a fixed three-step ritual: import, create, read.' },
              { t: 'code', caption: 'The Scanner ritual', code:
`import java.util.Scanner;                       // 1. import the class

Scanner keyboard = new Scanner(System.in);      // 2. create, wired to the keyboard
int num;

System.out.println("Please enter a number");
num = keyboard.nextInt();                       // 3. read with the right method
System.out.println("The number is " + num);` },
              { t: 'h', text: 'Which method reads what' },
              { t: 'table', head: ['Method', 'Reads'], rows: [
                ['`nextInt()`', 'one `int`'],
                ['`nextLong()`', 'one `long` (big integer)'],
                ['`nextDouble()`', 'one `double`'],
                ['`next()`', 'one **word** (stops at the first space)'],
                ['`nextLine()`', 'the **entire line** including spaces, as a String'],
              ]},
              { t: 'callout', kind: 'key', title: 'next() vs nextLine()', text: '`next()` stops reading at whitespace — type `Alan Turing` and `next()` gives you only `Alan`. `nextLine()` takes the whole line including every space.' },
              { t: 'callout', kind: 'warning', title: 'The Scanner constructor takes System.in', text: '`new Scanner(System.in)` — reading from the **in**put stream. Writing `new Scanner(System.out)` is a real error seen in labs: you cannot read from an output stream.' },
              { t: 'quiz', quizId: 'quiz-ch2-input', title: 'Pop Quiz — Console Input', questions: [
                {
                  type: 'mcq', prompt: 'The user types `Alan Turing` and presses Enter. What does keyboard.next() return?',
                  options: ['"Alan Turing"', '"Alan"', '"Turing"', 'An error'],
                  answer: 1,
                  explain: 'next() reads a single word — it stops at the first whitespace. To capture the full line, use nextLine().',
                },
                {
                  type: 'mcq', prompt: 'Which Scanner method reads a number with decimal places, like 2.6?',
                  options: ['nextInt()', 'nextDouble()', 'nextLine()', 'nextWord()'],
                  answer: 1,
                  explain: 'nextDouble() reads one double. There is no nextWord() — the word reader is next().',
                },
                {
                  type: 'error', prompt: 'Spot the error:',
                  code: 'Scanner keyboard = new Scanner(System.out);',
                  options: [
                    'Scanner is spelled wrong',
                    'Scanner needs no constructor',
                    'System.out is output — input needs System.in',
                    'Nothing is wrong',
                  ],
                  answer: 2,
                  explain: 'System.out is the standard output object (printing). Scanner must be constructed with System.in to read the keyboard.',
                },
                {
                  type: 'truefalse', prompt: 'To use Scanner, the program must first contain `import java.util.Scanner;` (or the fully qualified name).',
                  options: ['True', 'False'],
                  answer: 0,
                  explain: 'Scanner lives in java.util. Without the import (or writing java.util.Scanner everywhere), the compiler cannot find the class.',
                },
                {
                  type: 'mcq', prompt: 'What is the difference between nextInt() and nextLong()?',
                  options: [
                    'None, they are aliases',
                    'nextInt() reads int; nextLong() reads long, which can hold much bigger integers',
                    'nextLong() reads two numbers',
                    'nextLong() reads text',
                  ],
                  answer: 1,
                  explain: 'long is the 64-bit integer type — the same idea as int but a far larger range, which is why the example value 8800000000 in the tutorial needs a long.',
                },
              ]},
            ],
          },
          // -------------------------------------------------- 6. Console output
          {
            id: 'ch2-output',
            title: 'Console Output — print, println, printf',
            goal: 'Print on one line or many, and format numbers with printf to exactly the width and decimals you want.',
            blocks: [
              { t: 'p', text: '**System.out** is the standard output object. It offers three printing methods, each for a different job.' },
              { t: 'table', head: ['Method', 'Behaviour'], rows: [
                ['`print`', 'displays text and **stays** on the same line'],
                ['`println`', 'displays text, then moves the cursor to the **start of the next line**'],
                ['`printf`', 'displays text in a **format** you specify — widths, decimals, alignment'],
              ]},
              { t: 'h', text: 'printf — the format string' },
              { t: 'p', text: 'printf takes a **format string** containing placeholders, then fills each with a value. Each placeholder starts with `%`:' },
              { t: 'table', head: ['Code', 'Placeholder means', 'Example'], rows: [
                ['`%d`', 'decimal integer', '`printf("%d", 42)` → 42'],
                ['`%f`', 'fixed-point decimal', '`printf("%f", 3.14)` → 3.140000'],
                ['`%s`', 'String', '`printf("%s", "hi")` → hi'],
                ['`%c`', 'single char', '`printf("%c", \'A\')` → A'],
                ['`%e`', 'E-notation (scientific)', '`printf("%e", 31000.0)` → 3.100000e+04'],
                ['`%g`', 'general floating point', '`printf("%g", 0.000123)` → 0.000123'],
              ]},
              { t: 'h', text: 'Width and precision' },
              { t: 'p', text: 'Between `%` and the letter goes **width.precision**. Width reserves total character space (right-aligned by default); precision sets the decimal places. A `-` flag flips alignment to the left.' },
              { t: 'code', caption: 'Width and precision in action', code:
`System.out.printf("%6.2f", 22/7.0);
// width 6, 2 decimals: "  3.14"   (two leading spaces to fill 6 chars)

System.out.printf("PI%-6.2fValue", 22/7.0);
// left-aligned in 6:    "PI3.14  Value"  (trailing spaces)

System.out.printf("%4.2f\\n", 3.14159);
// width 4, 2 decimals:  "3.14"` },
              { t: 'callout', kind: 'key', title: 'Reading %6.2f', text: 'The **6** is the minimum total width (spaces included), the **.2** is 2 digits after the decimal point. `3.14` is 4 characters, so a width of 6 pads it with 2 spaces in front.' },
              { t: 'callout', kind: 'warning', title: 'The type must match the placeholder', text: '`printf("%4.2f", 3000)` with an **int** value is a runtime mismatch — `%f` expects a floating-point value. Cast or use `%d`.' },
              { t: 'h', text: 'Escape characters' },
              { t: 'p', text: 'Special characters inside string literals, written with a backslash:' },
              { t: 'list', items: [
                '`\\n` — newline: moves the cursor to the beginning of the next line',
                '`\\t` — horizontal tab',
                '`\\\\` — prints a single backslash',
                '`\\"` — prints a double quote character',
              ]},
              { t: 'quiz', quizId: 'quiz-ch2-output', title: 'Pop Quiz — Console Output', questions: [
                {
                  type: 'output', prompt: 'What does this display? (· shows a space)',
                  code: 'System.out.printf("%6.2f", 22/7.0);',
                  options: ['··3.14', '3.14··', '···3.14', '3.142'],
                  answer: 0,
                  explain: '22/7.0 ≈ 3.142857, formatted to 2 decimals = "3.14" (4 chars), padded to width 6 = two leading spaces. Numbers are right-aligned by default.',
                },
                {
                  type: 'output', prompt: 'What does this display? (· shows a space)',
                  code: 'System.out.printf("PI%-6.2fValue", 22/7.0);',
                  options: ['PI··3.14Value', 'PI3.14··Value', 'PI3.14Value', 'PI3.142Value'],
                  answer: 1,
                  explain: 'The - flag left-aligns: 3.14 occupies 6 slots with the padding pushed to the end, so the spaces land between 3.14 and Value.',
                },
                {
                  type: 'mcq', prompt: 'Which method leaves the cursor on the same line after printing?',
                  options: ['println', 'print', 'printf', 'none of them'],
                  answer: 1,
                  explain: 'print displays text without moving to a new line; println moves the cursor to the beginning of the next line when it finishes.',
                },
                {
                  type: 'error', prompt: 'Why does this fail at runtime?',
                  code: 'int num = 3000;\nSystem.out.printf("%4.2f\\n", num);',
                  options: [
                    'printf cannot print int',
                    '%f needs a floating-point value, but num is an int',
                    'The \\n is misplaced',
                    'It works fine',
                  ],
                  answer: 1,
                  explain: 'Placeholder and value type must agree: %f wants a double. Pass 3000.0 or cast: (double) num — or use %d for an int.',
                },
                {
                  type: 'output', prompt: 'What does this print?',
                  code: 'System.out.println("\\n is the newline character");',
                  options: [
                    '\\n is the newline character (literal backslash-n)',
                    'A blank line, then " is the newline character"',
                    'compile error',
                    'new line is the newline character',
                  ],
                  answer: 1,
                  explain: '\\n inside the string is an escape — it actually inserts a newline. To display the two characters \\ and n you would write "\\\\n".',
                },
              ]},
            ],
          },
          // -------------------------------------------------- 7. Comments
          {
            id: 'ch2-comments',
            title: 'Comments',
            goal: 'Annotate code the three Java ways and know what each is for.',
            blocks: [
              { t: 'p', text: 'A **comment** is text written for humans, not the computer — it is completely ignored when the program runs. Its job: help other programmers (and future you) understand the program.' },
              { t: 'code', caption: 'The three kinds of comment', code:
`// A single-line comment — to the end of the line

/* A multiple-line comment —
   everything between the markers is ignored */

/**
 * A documentation comment — describes a class or method,
 * and can be turned into HTML docs by the javadoc tool
 */` },
              { t: 'table', head: ['Kind', 'Syntax', 'Best for'], rows: [
                ['Single line', '`// …`', 'short clarifications'],
                ['Multi-line', '`/* … */`', 'blocking out several lines'],
                ['Documentation', '`/** … */`', 'describing what each class/method does; feeds the `javadoc` tool'],
              ]},
              { t: 'callout', kind: 'tip', title: 'Comment the why, not the what', text: 'Good comments explain **intent** — why the code does something — not a translation of what the code obviously already says.' },
              { t: 'quiz', quizId: 'quiz-ch2-comments', title: 'Pop Quiz — Comments', questions: [
                {
                  type: 'mcq', prompt: 'Which comment type is designed to be processed by the javadoc tool to generate documentation?',
                  options: ['// single line', '/* multi-line */', '/** documentation */', 'All of them equally'],
                  answer: 2,
                  explain: 'The /** … */ form marks documentation comments; javadoc extracts them into HTML pages describing each class and method.',
                },
                {
                  type: 'truefalse', prompt: 'Comments slow a program down because they must be skipped at runtime.',
                  options: ['True', 'False'],
                  answer: 1,
                  explain: 'Comments are stripped out at compile time — they cost zero runtime performance. They exist purely for human readers.',
                },
                {
                  type: 'mcq', prompt: 'How do you temporarily disable three lines of code without deleting them?',
                  options: [
                    'Put them inside /* … */',
                    'Rename the file',
                    'Prefix each line with the comment symbol or wrap all three in a block comment',
                    'Both wrapping in /* … */ and prefixing each line with // work',
                  ],
                  answer: 3,
                  explain: 'Either strategy "comments out" the lines. The block comment is quicker for many lines, but // per line survives if the block contains another */ inside.',
                },
                {
                  type: 'mcq', prompt: 'What is the primary purpose of a comment?',
                  options: [
                    'To make the compiler happy',
                    'To help programmers understand the program',
                    'To speed up execution',
                    'To reserve memory',
                  ],
                  answer: 1,
                  explain: 'Comments exist for people, not the machine — they are ignored at compile time and carry no runtime cost.',
                },
              ]},
            ],
          },
          // -------------------------------------------------- 8. Random numbers
          {
            id: 'ch2-random',
            title: 'Random Numbers',
            goal: 'Generate random numbers with the Random class — and control the range the way the exam expects.',
            blocks: [
              { t: 'p', text: 'Random numbers power games and simulations. Java\'s **Random** class implements a random number generator, and its usage mirrors the Scanner ritual: import, create, call.' },
              { t: 'code', caption: 'The Random ritual', code:
`import java.util.Random;

Random g = new Random();
int num;

num = g.nextInt();        // any random int — the full range
num = g.nextInt(100);     // 0 to 99 — one less than the argument!

int min = 10, max = 50;
int inRange = g.nextInt(max - min + 1) + min;   // 10 to 50 inclusive` },
              { t: 'callout', kind: 'key', title: 'nextInt(n) is 0 to n−1', text: '`g.nextInt(100)` produces **0 to 99**, never 100. The argument is the *count* of possible values, and the max value is always one less than it. Forgetting the −1 in a range formula is the classic bug.' },
              { t: 'callout', kind: 'tip', title: 'Range formula for min…max inclusive', text: '`nextInt(max − min + 1) + min` — the argument is **how many values** exist in the range, the `+ min` shifts the result up from a 0-base. For 10–50: nextInt(41) + 10.' },
              { t: 'quiz', quizId: 'quiz-ch2-random', title: 'Pop Quiz — Random Numbers', questions: [
                {
                  type: 'mcq', prompt: 'What values can `g.nextInt(50)` produce?',
                  options: ['1 to 50', '0 to 50', '0 to 49', '1 to 49'],
                  answer: 2,
                  explain: 'nextInt(n) generates 0 up to n−1. The argument is the number of possible values; the maximum produced is one less than it.',
                },
                {
                  type: 'mcq', prompt: 'Which expression generates a random number from 10 to 50 inclusive?',
                  options: [
                    'g.nextInt(50) + 10',
                    'g.nextInt(41) + 10',
                    'g.nextInt(10, 50)',
                    'g.nextInt(40) + 10',
                  ],
                  answer: 1,
                  explain: 'The range 10–50 contains 50−10+1 = 41 values, so nextInt(41) gives 0–40, and +10 shifts it to 10–50. nextInt(40)+10 tops out at 49; nextInt(50)+10 reaches 59.',
                },
                {
                  type: 'truefalse', prompt: '`g.nextInt()` with no argument can return negative numbers.',
                  options: ['True', 'False'],
                  answer: 0,
                  explain: 'No-argument nextInt() returns any int across the full range — including negatives. Use nextInt(n) when you need a controlled non-negative range.',
                },
                {
                  type: 'error', prompt: 'This code intends a random value 0–99 but something is off:',
                  code: 'Random g = new Random();\nint num = g.nextInt(1000);',
                  options: [
                    '1000 is fine, the range is 0–999',
                    'Nothing is wrong',
                    'The constructor argument is wrong',
                    'Random must be cast to int',
                  ],
                  answer: 0,
                  explain: 'nextInt(1000) is perfectly legal — it just gives 0–999, which is not the 0–99 the comment intended. To get 0–99, the argument must be 100.',
                },
                {
                  type: 'mcq', prompt: 'Which two classes in this chapter need `import java.util.…` before use?',
                  options: [
                    'System and Math',
                    'String and char',
                    'Scanner and Random',
                    'None, all are automatic',
                  ],
                  answer: 2,
                  explain: 'Scanner and Random live in the java.util package and need imports. System, Math and String belong to java.lang, which is imported automatically.',
                },
              ]},
            ],
          },
        ],
      },
    ],
  },
  week3, week4, week5, week6, week7, week8, week9, week10,
];
