// Tutorial Guide — Tutorial 6, Tutorial 7, Lab 6, Lab 7 (WIX1002, Chapters 6-7)

export const tutorial6 = {
  id: 'tutorial6',
  title: 'Tutorial 6 — Java Methods',
  subtitle: 'Static method drills: maximum, square and pentagonal numbers, combination, digit and letter counts, arrays as parameters.',
  questions: [
    {
      id: 't6q1',
      title: 'Q1 — Static method drills',
      statement: 'Define static methods that: a. return the maximum of 3 int parameters. b. determine whether an int is a square number. c. compute C(n,k) = n!/(k!(n−k)!). d. determine whether a parameter is a pentagonal number (Pn = ½n(3n−1)). e. display the number of letters and digits in a String. f. a void method generating 10 random numbers into its array parameter. g. a void method that returns BOTH the area and the circumference of a circle given the radius (Area = πr², Circumference = 2πr).',
      hints: [
        { level: 1, label: 'Nudge', text: 'Every item is one `public static returnType name(params)` header plus a small body. The interesting ones: (b) loop i while i*i < n then compare; (f) arrays are reference types — writes through the parameter stick; (g) a method can only RETURN one value — so write both results into a double[] parameter, the array trick again.' },
        { level: 2, label: 'Approach', text: '(a) nested comparisons or the ternary. (b) `for (int i = 0; i*i < n; i++);` then `return i*i == n;`. (c) one loop computing the product form. (d) loop m while P(m) <= x, check equality. (e) one pass with Character.isLetter / isDigit. (f) `public static void fill(int[] a)` with nextInt(101). (g) `public static void circle(double radius, double[] results)` — results[0] = π r², results[1] = 2 π r.' },
        { level: 3, label: 'Architecture', text: '(g) is the exam version of the (f) lesson: Java methods return at most ONE value, so "returning two" means writing through a reference — a double[2] parameter filled in place. The caller allocates `double[] out = new double[2]`, calls circle(r, out), and reads both slots afterwards. This out-parameter idiom is exactly why the lecture shows arrays as parameters.' },
        { level: 4, label: 'Skeleton', text: '(a) public static int max3(int a, int b, int c)\n(b) public static boolean isSquare(int n)\n(c) public static long combination(int n, int k)\n(d) public static boolean isPentagonal(int x)\n(e) public static void countChars(String s)\n(f) public static void fillRandom(int[] a)\n(g) public static void circle(double radius, double[] results)' },
      ],
      answer: {
        code:
`// (a) maximum of three
public static int max3(int a, int b, int c) {
    int max = a;
    if (b > max) max = b;
    if (c > max) max = c;
    return max;
}

// (b) square number test
public static boolean isSquare(int n) {
    int i = 0;
    while (i * i < n) {
        i++;
    }
    return i * i == n;
}

// (c) combination C(n, k)
public static long combination(int n, int k) {
    long result = 1;
    for (int i = 1; i <= k; i++) {
        result = result * (n - k + i) / i;
    }
    return result;
}

// (d) pentagonal number test: P(m) = m(3m - 1) / 2
public static boolean isPentagonal(int x) {
    int m = 1;
    while (m * (3 * m - 1) / 2 < x) {
        m++;
    }
    return m * (3 * m - 1) / 2 == x;
}

// (e) letters and digits count
public static void countChars(String s) {
    int letters = 0;
    int digits = 0;
    for (int i = 0; i < s.length(); i++) {
        if (Character.isLetter(s.charAt(i))) letters++;
        if (Character.isDigit(s.charAt(i))) digits++;
    }
    System.out.println("Letters: " + letters + ", Digits: " + digits);
}

// (f) fill the CALLER's array - reference parameter
public static void fillRandom(int[] a) {
    Random r = new Random();
    for (int i = 0; i < a.length; i++) {
        a[i] = r.nextInt(101);
    }
}

// (g) return BOTH area and circumference via an array parameter
public static void circle(double radius, double[] results) {
    results[0] = Math.PI * radius * radius;      // area
    results[1] = 2 * Math.PI * radius;           // circumference
}

// caller:
// double[] out = new double[2];
// circle(5.0, out);
// System.out.println(out[0] + " " + out[1]);`,
        explanation: 'Each drill exercises one method concept. (b) and (d) use the overshoot-then-compare pattern: advance until the candidate reaches/exceeds x, then equality answers the question. (c) computes the product form of C(n,k) which stays integral at every step (n−k+1 … n divided progressively). (f) demonstrates reference parameters — a void method still changes the caller\'s array because the copied reference targets the same memory. (g) is the same trick serving a different need: a method can return only ONE value, so "returning" area AND circumference means writing both into a double[2] the caller allocates — the out-parameter idiom.',
      },
    },
    {
      id: 't6q2',
      title: 'Q2 — Three numbers in decreasing order',
      statement: 'Write a program with a method that displays three numbers in decreasing order.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The method takes three int parameters and prints — no return (**void**). The ordering logic is the biggest-of-three pattern extended to all three positions.' },
        { level: 2, label: 'Approach', text: 'Inside the method: find the max ( Tutorial 3 Q4 pattern), print it; among the remaining two, print the larger then the smaller. Or three chained comparisons covering all orderings.' },
        { level: 3, label: 'Architecture', text: 'void displayDecreasing(int a, int b, int c) — the parameters are copies (call-by-value), which is fine because printing needs no mutation. Structure: determine the largest of the three, then the larger of the leftover pair — a two-round knockout, printed round by round.' },
        { level: 4, label: 'Skeleton', text: 'public static void displayDecreasing(int a, int b, int c) {\n    // print max, then mid, then min\n}\n// tester:\ndisplayDecreasing(3, 9, 5);   // 9 5 3' },
      ],
      answer: {
        code:
`public class DecreasingOrder {
    public static void displayDecreasing(int a, int b, int c) {
        int max = a;
        if (b > max) max = b;
        if (c > max) max = c;

        int min = a;
        if (b < min) min = b;
        if (c < min) min = c;

        int mid = a + b + c - max - min;

        System.out.println(max + " " + mid + " " + min);
    }

    public static void main(String[] args) {
        displayDecreasing(3, 9, 5);      // 9 5 3
        displayDecreasing(1, 2, 3);      // 3 2 1
        displayDecreasing(7, 7, 2);      // 7 7 2
    }
}`,
        explanation: 'Two passes (max and min) plus the arithmetic identity a+b+c−max−min = the middle value — a neat trick that avoids a forest of nested ifs and still handles ties. The method is void: it displays rather than returns, and call-by-value is harmless since nothing needs to change.',
      },
    },
  ],
};

export const lab6 = {
  id: 'lab6',
  title: 'Lab 6 — Java Methods',
  subtitle: 'Triangular numbers, multiPrint shapes, digit reversal, Euclid\'s GCD, a multiplication game, palindromic primes and emirps.',
  questions: [
    {
      id: 'l6q1',
      title: 'Q1 — Triangular numbers',
      statement: 'Write a method that returns a triangular number (1+2+3+…+n). Use it to display the first 20 triangular numbers.',
      hints: [
        { level: 1, label: 'Nudge', text: 'One **method** (loop-accumulate, return the sum) plus a **driver loop** in main calling it 20 times. Separate the concepts: computation in the method, repetition in main.' },
        { level: 2, label: 'Approach', text: '`public static int triangular(int n) { int t = 0; for (int i = 1; i <= n; i++) t += i; return t; }` then `for (int i = 1; i <= 20; i++) System.out.print(triangular(i) + " ");`' },
        { level: 3, label: 'Architecture', text: 'The division of labour is the lesson: the method computes ONE triangular number (its own accumulator, local variable), main handles the sequence. Each call gets fresh local variables — that is why recursion works and why no state leaks between calls. Output: 1 3 6 10 15 … 210.' },
        { level: 4, label: 'Skeleton', text: 'public static int triangular(int n) {\n    int t = 0;\n    for (int i = 1; i <= n; i++)\n        t += i;\n    return t;\n}\n// main:\nfor (int i = 1; i <= 20; i++)\n    System.out.print(triangular(i) + " ");' },
      ],
      answer: {
        code:
`public class TriangularNumbers {
    public static int triangular(int n) {
        int t = 0;
        for (int i = 1; i <= n; i++) {
            t += i;
        }
        return t;
    }

    public static void main(String[] args) {
        for (int i = 1; i <= 20; i++) {
            System.out.print(triangular(i) + " ");
        }
        System.out.println();
    }
}`,
        explanation: 'The method owns the accumulation (its local t starts at 0 on every call); main owns the sequence. Clean separation: change the method to the Gauss formula n(n+1)/2 and main is untouched. First 20: 1 3 6 10 15 21 28 36 45 55 66 78 91 105 120 136 153 171 190 210.',
      },
    },
    {
      id: 'l6q2',
      title: 'Q2 — multiPrint: triangles and diamonds',
      statement: 'Write a method multiPrint(int n, char c) that prints n copies of character c. Use it to display triangles and diamonds made of a chosen character.',
      hints: [
        { level: 1, label: 'Nudge', text: 'multiPrint is the **atom** — one line of n copies. Shapes are then BUILT from atoms: a triangle row i is multiPrint(i, c) plus a newline; a diamond is a growing half, the widest row, then a shrinking half.' },
        { level: 2, label: 'Approach', text: '`public static void multiPrint(int n, char c) { for (int i = 0; i < n; i++) System.out.print(c); }` — the caller adds the println. Triangle of height h: rows 1..h of multiPrint(row, c). Diamond of height h (odd): top rows 1, 3, 5 … h, bottom h−2 … 1.' },
        { level: 3, label: 'Architecture', text: 'The design lesson: the method does ONE thing (n copies, no newline — the newline belongs to the caller, so the same atom serves triangles, diamonds, rectangles). The diamond is two loops sharing the widest row exactly once: up 1,3,5,…,h then down h−2,…,3,1. Adding leading spaces (multiPrint of spaces first) centres the diamond — still the same atom.' },
        { level: 4, label: 'Skeleton', text: 'public static void multiPrint(int n, char c) {\n    for (int i = 0; i < n; i++)\n        System.out.print(c);\n}\n// triangle:\nfor (int row = 1; row <= h; row++) {\n    multiPrint(row, c);\n    System.out.println();\n}\n// diamond (h odd):\nfor (int row = 1; row <= h; row += 2) { multiPrint(row, c); System.out.println(); }\nfor (int row = h - 2; row >= 1; row -= 2) { multiPrint(row, c); System.out.println(); }' },
      ],
      answer: {
        code:
`public class MultiPrint {
    public static void multiPrint(int n, char c) {
        for (int i = 0; i < n; i++) {
            System.out.print(c);
        }
    }

    public static void triangle(int height, char c) {
        for (int row = 1; row <= height; row++) {
            multiPrint(row, c);
            System.out.println();
        }
    }

    public static void diamond(int height, char c) {   // height odd
        for (int row = 1; row <= height; row += 2) {
            multiPrint((height - row) / 2, ' ');   // centring spaces
            multiPrint(row, c);
            System.out.println();
        }
        for (int row = height - 2; row >= 1; row -= 2) {
            multiPrint((height - row) / 2, ' ');
            multiPrint(row, c);
            System.out.println();
        }
    }

    public static void main(String[] args) {
        triangle(5, '*');
        System.out.println();
        diamond(7, '*');
    }
}`,
        explanation: 'multiPrint prints exactly n copies and NOTHING else — no newline — so it composes: every shape is a loop of (optional spaces + copies + println). The triangle grows row by row; the diamond is a growing odd sequence 1,3,…,h followed by the shrinking h−2,…,1, with (height−row)/2 space atoms centring each row. One method, three shapes — the reuse that methods exist to provide.',
      },
    },
    {
      id: 'l6q3',
      title: 'Q3 — Reverse an array of integers',
      statement: 'Write a Java method that accepts an array of 10 integers and reverses the integers in the array: 1234 becomes 4321 (each element is itself a number to reverse, and the elements stay in place).',
      hints: [
        { level: 1, label: 'Nudge', text: 'Each element is a NUMBER whose DIGITS must be reversed — the modulo-division pattern applied per element. The array itself keeps its order (or reverses too, per your reading — state your convention).' },
        { level: 2, label: 'Approach', text: 'For each i: `int rev = 0, n = a[i]; while (n > 0) { rev = rev * 10 + n % 10; n /= 10; } a[i] = rev;` — build the reversed number digit by digit. This writes through the array parameter, so the caller sees the change (reference semantics).' },
        { level: 3, label: 'Architecture', text: 'The digit-reversal accumulator: `rev = rev*10 + n%10` appends the last digit of n to rev while n sheds it — 1234 → 4 → 43 → 432 → 4321. Because the method writes a[i], it should be **void** — the array mutation IS the output, visible to the caller through the shared reference. Handle negatives with Math.abs if your spec needs them (and re-apply the sign).' },
        { level: 4, label: 'Skeleton', text: 'public static void reverseDigits(int[] a) {\n    for (int i = 0; i < a.length; i++) {\n        int rev = 0;\n        int n = a[i];\n        while (n > 0) {\n            rev = rev * 10 + n % 10;\n            n = n / 10;\n        }\n        a[i] = rev;\n    }\n}' },
      ],
      answer: {
        code:
`public class ReverseDigits {

    public static void reverseDigits(int[] a) {
        for (int i = 0; i < a.length; i++) {
            int rev = 0;
            int n = a[i];
            while (n > 0) {
                rev = rev * 10 + n % 10;   // append last digit
                n = n / 10;                // drop it
            }
            a[i] = rev;
        }
    }

    public static void main(String[] args) {
        int[] numbers = {1234, 567, 90, 1000, 12345, 6789, 12, 345, 678, 9};
        reverseDigits(numbers);
        for (int i = 0; i < numbers.length; i++) {
            System.out.print(numbers[i] + " ");
        }
        System.out.println();
    }
}`,
        explanation: 'Digit reversal per element: rev = rev*10 + n%10 consumes the number from the right while building the result from the left — 1234 → 4 → 43 → 432 → 4321. The method is void on purpose: writing a[i] mutates the caller\'s array through the shared reference, the Chapter 6 signature lesson in action. Note 90 → 9 and 1000 → 1 — trailing zeros vanish because they are leading zeros of the result.',
      },
    },
    {
      id: 'l6q4',
      title: 'Q4 — Euclidean GCD',
      statement: 'Implement the Euclidean Algorithm as a method returning the GCD of two positive integers. Use it for (24, 8) and (200, 625).',
      hints: [
        { level: 1, label: 'Nudge', text: 'Euclid: **gcd(a, b) = gcd(b, a % b)**, repeated until b is 0 — then a is the answer. A loop, not recursion, fits this chapter.' },
        { level: 2, label: 'Approach', text: '`while (b != 0) { int r = a % b; a = b; b = r; } return a;` — each pass shrinks the pair. Test: gcd(24,8) → (8,0) → 8; gcd(200,625) → (625,200)… the first pass swaps automatically.' },
        { level: 3, label: 'Architecture', text: 'The algorithm\'s invariants: a stays ≥ 0, b shrinks strictly each pass (r < b always), so termination is guaranteed. The swap-on-first-pass behaviour (a < b just exchanges them) makes parameter order irrelevant — gcd(200,625) = gcd(625,200) = 25. The method is pure: two int parameters in, one int out.' },
        { level: 4, label: 'Skeleton', text: 'public static int gcd(int a, int b) {\n    while (b != 0) {\n        int r = a % b;\n        a = b;\n        b = r;\n    }\n    return a;\n}\n// main: gcd(24, 8) -> 8, gcd(200, 625) -> 25' },
      ],
      answer: {
        code:
`public class EuclideanGcd {
    public static int gcd(int a, int b) {
        while (b != 0) {
            int remainder = a % b;
            a = b;
            b = remainder;
        }
        return a;
    }

    public static void main(String[] args) {
        System.out.println("GCD(24, 8) = " + gcd(24, 8));
        System.out.println("GCD(200, 625) = " + gcd(200, 625));
    }
}`,
        explanation: 'Each iteration replaces (a, b) with (b, a mod b) — the pair shrinks until b = 0, leaving the GCD in a. gcd(24, 8): (24,8) → (8,0) → 8. gcd(200, 625): the first pass swaps to (625,200) → (200,25) → (25,0) → 25 — Euclid self-corrects "wrong" order. The temporary variable is essential: assigning a = b before saving the remainder would lose it.',
      },
    },
    {
      id: 'l6q5',
      title: 'Q5 — Multiplication game',
      statement: 'Write a method comparing whether the third parameter equals the product of parameters 1 and 2. Then build a multiplication game with random numbers 0–12: ask, check with the method, respond.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The checker is a one-line boolean method: `return a * b == c;`. The game loop: two random factors, read the answer, pass all three to the checker, respond.' },
        { level: 2, label: 'Approach', text: '`public static boolean isProduct(int a, int b, int c) { return a * b == c; }`. Main: generate a, b with nextInt(13), prompt "What is a x b?", read guess, then `if (isProduct(a, b, guess)) print correct else reveal a*b`.' },
        { level: 3, label: 'Architecture', text: 'Random 0–12 needs nextInt(13) — 13 values. The method is the game\'s entire rule engine: main handles I/O and randomness, the method owns correctness — the modularisation lesson of the chapter. Wrapping it in a while lets the player continue (e.g. until a sentinel like −1 for the answer).' },
        { level: 4, label: 'Skeleton', text: 'public static boolean isProduct(int a, int b, int c) {\n    return a * b == c;\n}\n// main:\nint a = r.nextInt(13), b = r.nextInt(13);\nSystem.out.print(a + " x " + b + " = ? ");\nint guess = in.nextInt();\nif (isProduct(a, b, guess))\n    System.out.println("Correct!");\nelse\n    System.out.println("Wrong - it is " + (a * b));' },
      ],
      answer: {
        code:
`import java.util.Random;
import java.util.Scanner;

public class MultiplicationGame {
    public static boolean isProduct(int a, int b, int c) {
        return a * b == c;
    }

    public static void main(String[] args) {
        Random r = new Random();
        Scanner in = new Scanner(System.in);

        int a = r.nextInt(13);          // 0 to 12
        int b = r.nextInt(13);

        System.out.print("What is " + a + " x " + b + "? ");
        int guess = in.nextInt();

        if (isProduct(a, b, guess)) {
            System.out.println("Correct!");
        } else {
            System.out.println("Wrong. The answer is " + (a * b));
        }
    }
}`,
        explanation: 'The one-line method is the point: correctness logic lives in isProduct, presentation lives in main — swap the quiz for division or addition and only main changes. nextInt(13) covers 0–12 exactly (13 possible values). The boolean return drives the if-else directly, no intermediate variable needed.',
      },
    },
    {
      id: 'l6q6',
      title: 'Q6 — Palindromic primes and emirps',
      statement: 'Write a method determining whether a number is a palindromic prime, and another determining whether a number is an emirp (a prime whose REVERSE is also prime, but which is not itself a palindrome). Display the first 20 of each.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Three building blocks reused everywhere: **isPrime(n)** (Lab 4), **reverse(n)** (digit reversal), and palindrome = `n == reverse(n)`. Each definition composes them: palindromic prime = prime AND palindrome; emirp = prime AND prime(reverse(n)) AND NOT palindrome.' },
        { level: 2, label: 'Approach', text: 'Write `static boolean isPrime(int n)` (trial division), `static int reverse(int n)` (rev = rev*10 + n%10). Then `static boolean isPalindromicPrime(int n) { return isPrime(n) && n == reverse(n); }` and `static boolean isEmirp(int n) { return isPrime(n) && isPrime(reverse(n)) && n != reverse(n); }`. Two counting loops in main print the first 20 of each.' },
        { level: 3, label: 'Architecture', text: 'The definitions map one-to-one onto the English: each is a single boolean expression of the primitives — no loops inside the definitions themselves. The drivers are the "collect first N" pattern from Lab 4 Q8 (primes): a while on the found-count with the candidate always advancing. Emirp\'s "not a palindrome" guard matters: 11 or 101 would otherwise count as both. Expected starts: palindromic primes 2 3 5 7 11 101…, emirps 13 17 31 37 71 73…' },
        { level: 4, label: 'Skeleton', text: 'static boolean isPrime(int n) { ... }\nstatic int reverse(int n) { ... }\nstatic boolean isPalindromicPrime(int n) {\n    return isPrime(n) && n == reverse(n);\n}\nstatic boolean isEmirp(int n) {\n    return isPrime(n) && isPrime(reverse(n)) && n != reverse(n);\n}\n// main: count-first-20 loops per category' },
      ],
      answer: {
        code:
`public class Emirp {
    public static boolean isPrime(int n) {
        if (n < 2) return false;
        for (int d = 2; d < n; d++) {
            if (n % d == 0) return false;
        }
        return true;
    }

    public static int reverse(int n) {
        int rev = 0;
        while (n > 0) {
            rev = rev * 10 + n % 10;
            n = n / 10;
        }
        return rev;
    }

    public static boolean isPalindromicPrime(int n) {
        return isPrime(n) && n == reverse(n);
    }

    public static boolean isEmirp(int n) {
        return isPrime(n) && isPrime(reverse(n)) && n != reverse(n);
    }

    public static void main(String[] args) {
        System.out.print("Palindromic primes: ");
        int found = 0;
        int candidate = 2;
        while (found < 20) {
            if (isPalindromicPrime(candidate)) {
                System.out.print(candidate + " ");
                found++;
            }
            candidate++;
        }
        System.out.println();

        System.out.print("Emirps: ");
        found = 0;
        candidate = 2;
        while (found < 20) {
            if (isEmirp(candidate)) {
                System.out.print(candidate + " ");
                found++;
            }
            candidate++;
        }
        System.out.println();
    }
}`,
        explanation: 'Two reusable primitives (isPrime, reverse) and the definitions become one-line boolean expressions that read like the problem statement — the composability that methods exist for. The emirp guard n != reverse(n) excludes palindromes so the two lists stay disjoint (11 appears only in the first). The drivers are the count-first-N pattern: while on found, candidate always advancing, failures not counted.',
      },
    },
  ],
};

export const tutorial7 = {
  id: 'tutorial7',
  title: 'Tutorial 7 — File I/O',
  subtitle: 'Text and binary writing/reading, error correction, and a sentence-to-binary file conversion.',
  questions: [
    {
      id: 't7q1',
      title: 'Q1 — Text and binary file pairs',
      statement: 'a. Store ten random integers (0–1000) to text file integer.txt. b. Read it back; display all integers and the largest. c. Store ten random integers to binary file integer.dat. d. Read it back; display all integers and the average.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Four separate programs sharing one array: **write text** (PrintWriter + println), **read text** (Scanner + hasNextInt), **write binary** (ObjectOutputStream + writeInt), **read binary** (ObjectInputStream + readInt with EOFException).' },
        { level: 2, label: 'Approach', text: '(a) generate 10 values into an array, then `out.println(num[i])` per line. (b) `while (in.hasNextInt()) { int v = in.nextInt(); … track max }`. (c) `out.writeInt(num[i])` for each. (d) `while(true) { readInt… } catch (EOFException) {}` with a sum and count.' },
        { level: 3, label: 'Architecture', text: 'Each half is the standard stream ritual: construct in try/catch (IOException for writing, FileNotFoundException for reading text, both + EOFException for reading binary), process, close. The writing programs generate once into an array and write element by element; the reading programs never assume the count — text uses hasNextInt, binary uses the EOFException idiom. One value per line keeps the text file trivially scannable.' },
        { level: 4, label: 'Skeleton', text: '(a) PrintWriter out = new PrintWriter(new FileOutputStream("integer.txt"));\n    out.println(num[i]);  out.close();\n(b) while (in.hasNextInt()) { int v = in.nextInt(); if (v > max) max = v; }\n(c) ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("integer.dat"));\n    out.writeInt(num[i]);  out.close();\n(d) try { while (true) { sum += in.readInt(); count++; } }\n    catch (EOFException e) { }' },
      ],
      answer: {
        code:
`// (a) write ten random ints to a text file
import java.io.PrintWriter;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.Random;

public class WriteText {
    public static void main(String[] args) {
        Random r = new Random();
        int[] num = new int[10];
        for (int i = 0; i < num.length; i++) {
            num[i] = r.nextInt(1001);       // 0 to 1000
        }

        try {
            PrintWriter out =
                new PrintWriter(new FileOutputStream("integer.txt"));
            for (int i = 0; i < num.length; i++) {
                out.println(num[i]);
            }
            out.close();
        } catch (IOException e) {
            System.out.println("Problem with file output");
        }
    }
}

// (b) read the text file, display all and the largest
import java.util.Scanner;
import java.io.FileInputStream;
import java.io.FileNotFoundException;

public class ReadText {
    public static void main(String[] args) {
        try {
            Scanner in =
                new Scanner(new FileInputStream("integer.txt"));
            int max = Integer.MIN_VALUE;
            while (in.hasNextInt()) {
                int v = in.nextInt();
                System.out.print(v + " ");
                if (v > max) max = v;
            }
            in.close();
            System.out.println("\\nLargest: " + max);
        } catch (FileNotFoundException e) {
            System.out.println("File was not found");
        }
    }
}

// (c) write ten random ints to a binary file
import java.io.ObjectOutputStream;
import java.io.FileOutputStream;
import java.io.IOException;

public class WriteBinary {
    public static void main(String[] args) {
        Random r = new Random();
        try {
            ObjectOutputStream out =
                new ObjectOutputStream(new FileOutputStream("integer.dat"));
            for (int i = 0; i < 10; i++) {
                out.writeInt(r.nextInt(1001));
            }
            out.close();
        } catch (IOException e) {
            System.out.println("Problem with file output");
        }
    }
}

// (d) read the binary file, display all and the average
import java.io.ObjectInputStream;
import java.io.FileInputStream;
import java.io.EOFException;
import java.io.IOException;

public class ReadBinary {
    public static void main(String[] args) {
        int sum = 0;
        int count = 0;
        try {
            ObjectInputStream in =
                new ObjectInputStream(new FileInputStream("integer.dat"));
            try {
                while (true) {              // EOF marks the end
                    int v = in.readInt();
                    System.out.print(v + " ");
                    sum += v;
                    count++;
                }
            } catch (EOFException e) { }
            in.close();
        } catch (IOException e) {
            System.out.println("Problem with file input");
        }
        if (count > 0) {
            System.out.printf("%nAverage: %.2f%n", (double) sum / count);
        }
    }
}`,
        explanation: 'The same data through both pipelines. Text: PrintWriter.println writes each value on its own line; Scanner with hasNextInt reads without knowing the count; the max seeds from Integer.MIN_VALUE so any value beats it. Binary: writeInt/readInt must pair exactly, and since binary streams have no hasNext, the inner while(true) with an empty EOFException catch IS the end-of-file detector — note the nested try blocks: the inner one stops the reading loop, the outer one guards opening.',
      },
    },
    {
      id: 't7q2',
      title: 'Q2 — Correct four broken file snippets',
      statement: 'Correct the errors: (a) PrintWriter with "d:\\data\\matrix.txt" backslashes; (b) catch FileNotFoundException on a PrintWriter block; (c) Scanner on a .dat binary file with readInt; (d) ObjectOutputStream with print(\'A\').',
      hints: [
        { level: 1, label: 'Nudge', text: 'One broken rule per snippet: **escape backslashes**, **match the exception to the stream**, **Scanner cannot read binary**, and **ObjectOutputStream has no print**.' },
        { level: 2, label: 'Approach', text: '(a) escape as "d:\\\\data\\\\matrix.txt" — or use forward slashes "d:/data/matrix.txt". (b) PrintWriter + FileOutputStream throws **IOException** (FileNotFoundException is for reading). (c) binary .dat needs **ObjectInputStream.readint** — Scanner is for text. (d) use **writeChar(\'A\')** (or writeInt for its code).' },
        { level: 3, label: 'Architecture', text: 'The class pairings are the exam table: writing text = PrintWriter(FileOutputStream) catching IOException; reading text = Scanner(FileInputStream) or BufferedReader(FileReader) catching FileNotFoundException; binary = Object streams with writeInt/readInt/writeUTF. Backslash is Java\'s escape character, so a Windows path needs \\\\ (or forward slashes, which Java accepts on all platforms).' },
        { level: 4, label: 'Skeleton', text: '(a) new PrintWriter(new FileOutputStream("d:\\\\data\\\\matrix.txt"))\n(b) catch (IOException e)\n(c) ObjectInputStream a = new ObjectInputStream(new FileInputStream("data.dat"));\n    num = a.readInt();\n(d) o.writeChar(\'A\');' },
      ],
      answer: {
        code:
`// (a) escape the backslashes (or use forward slashes)
PrintWriter out = new PrintWriter(
    new FileOutputStream("d:\\\\data\\\\matrix.txt"));

// (b) writing throws IOException, not FileNotFoundException
try {
    PrintWriter out = new PrintWriter(new FileOutputStream("data.txt"));
    // ...
    out.close();
} catch (IOException e) {
    System.out.println("Problem with file output");
}

// (c) binary files need the Object stream pair
ObjectInputStream a =
    new ObjectInputStream(new FileInputStream("data.dat"));
num = a.readInt();
a.close();

// (d) ObjectOutputStream has writeChar, not print
ObjectOutputStream o =
    new ObjectOutputStream(new FileOutputStream("data.dat"));
o.writeChar('A');
o.close();`,
        explanation: 'Four stream-law violations. (a) backslash is the escape character, so "d:\\data" embeds \\d — an illegal escape; double it or use slashes. (b) the catch must match what the block actually throws: file WRITING fails with IOException (the file is created, not opened); FileNotFoundException belongs to reading. (c) Scanner reads characters — feeding it a .dat binary stream scrambles the data; ObjectInputStream.readInt is the counterpart of writeInt. (d) ObjectOutputStream speaks writeInt/writeChar/writeUTF — no print family.',
      },
    },
    {
      id: 't7q3',
      title: 'Q3 — Sentence to binary and back',
      statement: 'Convert a sentence into binary (8-bit ASCII per character) stored in text file data.txt. Then read the file and display the sentence.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Two programs. **Encode**: for each character, produce its 8-bit pattern (the Tutorial 5 binary drill!) and write it to the file. **Decode**: read each 8-char group and rebuild the character value.' },
        { level: 2, label: 'Approach', text: 'Encode: `for each char c` → compute bits into an 8-slot array (c % 2, c / 2 loop), print them into the PrintWriter in order (MSB first). Decode: read 8 characters at a time (next().charAt or a token per byte), value = sum of bit × 2^position, append (char) value.' },
        { level: 3, label: 'Architecture', text: 'The bridge between the two programs is the FILE FORMAT: every character is exactly 8 characters of \'0\'/\'1\' — the decoder can trust groups of 8. Encoding reuses modulo-division (bits least-significant first, so write the array backwards). Decoding is positional: the leftmost bit is 2⁷, so multiply by powers of two as you scan left to right (or shift: value = value*2 + bit).' },
        { level: 4, label: 'Skeleton', text: "// encode, per character c:\nint[] bits = new int[8];\nint v = c;\nfor (int i = 0; i < 8; i++) { bits[i] = v % 2; v /= 2; }\nfor (int i = 7; i >= 0; i--) out.print(bits[i]);\n// decode, per 8-char token s:\nint v2 = 0;\nfor (int i = 0; i < 8; i++) v2 = v2 * 2 + (s.charAt(i) - '0');\nsentence += (char) v2;" },
      ],
      answer: {
        code:
`// Encode: sentence -> 8-bit ASCII -> data.txt
import java.io.PrintWriter;
import java.io.FileOutputStream;
import java.io.IOException;

public class EncodeSentence {
    public static void main(String[] args) {
        String sentence = "Hello";

        try {
            PrintWriter out =
                new PrintWriter(new FileOutputStream("data.txt"));

            for (int p = 0; p < sentence.length(); p++) {
                char c = sentence.charAt(p);
                int[] bits = new int[8];
                int v = c;                      // ASCII code
                for (int i = 0; i < 8; i++) {
                    bits[i] = v % 2;
                    v = v / 2;
                }
                for (int i = 7; i >= 0; i--) {  // MSB first
                    out.print(bits[i]);
                }
                out.println();                  // one byte per line
            }
            out.close();
        } catch (IOException e) {
            System.out.println("Problem with file output");
        }
    }
}

// Decode: data.txt -> sentence
import java.util.Scanner;
import java.io.FileInputStream;
import java.io.FileNotFoundException;

public class DecodeSentence {
    public static void main(String[] args) {
        String sentence = "";
        try {
            Scanner in =
                new Scanner(new FileInputStream("data.txt"));
            while (in.hasNext()) {
                String byteStr = in.next();      // 8 chars of 0/1
                int v = 0;
                for (int i = 0; i < 8; i++) {
                    v = v * 2 + (byteStr.charAt(i) - '0');
                }
                sentence += (char) v;
            }
            in.close();
            System.out.println(sentence);
        } catch (FileNotFoundException e) {
            System.out.println("File was not found");
        }
    }
}`,
        explanation: 'The encode program chains two known patterns: charAt walking the string, and modulo-division producing 8 bits (least-significant first — hence the backwards write). The file format is the contract: exactly 8 binary characters per source character, one per line. The decoder exploits it with the shift-accumulate value = value*2 + bit, then casts the code back to char. "Hello" becomes 01001000 01100101 01101100 01101100 01101111 and back.',
      },
    },
  ],
};

export const lab7 = {
  id: 'lab7',
  title: 'Lab 7 — File I/O',
  subtitle: 'Course-name lookup from binary, web page to file, reversed lines, file statistics.',
  questions: [
    {
      id: 'l7q1',
      title: 'Q1 — Course code lookup',
      statement: 'Store the course table (WXES1116 Programming I, WXES1115 Data Structure, WXES1110 Operating System, WXES1112 Computing Mathematics I) in binary file coursename.dat. Ask for a course code and display the course name from the file.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Two phases again: a **writer program** (store code + name pairs with writeUTF) and a **reader** (walk the records until the code matches or the file ends).' },
        { level: 2, label: 'Approach', text: 'Write: `out.writeUTF("WXES1116"); out.writeUTF("Programming I");` for each pair. Read: with ObjectInputStream, inside while(true): read two UTFs per record, compare the code with equals, print the name on a match; EOFException ends the search.' },
        { level: 3, label: 'Architecture', text: 'The record structure is the design: each record = code (writeUTF) + name (writeUTF), always in that order, so the reader consumes them in pairs. The search loop breaks on TWO exits — match found (print + break) or EOF (the catch reports not found). The name lookup is linear search over file records — arrays not required, the stream IS the storage.' },
        { level: 4, label: 'Skeleton', text: '// write: out.writeUTF(code); out.writeUTF(name);\n// read:\nboolean found = false;\ntry {\n    while (true) {\n        String code = in.readUTF();\n        String name = in.readUTF();\n        if (code.equals(target)) {\n            System.out.println(name);\n            found = true;\n            break;\n        }\n    }\n} catch (EOFException e) { }\nif (!found) System.out.println("Not found");' },
      ],
      answer: {
        code:
`import java.io.ObjectOutputStream;
import java.io.ObjectInputStream;
import java.io.FileOutputStream;
import java.io.FileInputStream;
import java.io.EOFException;
import java.io.IOException;
import java.util.Scanner;

public class CourseLookup {
    public static void main(String[] args) {
        // --- write the table once ---
        try {
            ObjectOutputStream out = new ObjectOutputStream(
                new FileOutputStream("coursename.dat"));
            out.writeUTF("WXES1116"); out.writeUTF("Programming I");
            out.writeUTF("WXES1115"); out.writeUTF("Data Structure");
            out.writeUTF("WXES1110"); out.writeUTF("Operating System");
            out.writeUTF("WXES1112"); out.writeUTF("Computing Mathematics I");
            out.close();
        } catch (IOException e) {
            System.out.println("Problem with file output");
        }

        // --- look up a code ---
        Scanner keyboard = new Scanner(System.in);
        System.out.print("Enter course code: ");
        String target = keyboard.next();

        boolean found = false;
        try {
            ObjectInputStream in = new ObjectInputStream(
                new FileInputStream("coursename.dat"));
            try {
                while (true) {
                    String code = in.readUTF();
                    String name = in.readUTF();     // pairs stay in order
                    if (code.equals(target)) {
                        System.out.println("Course name: " + name);
                        found = true;
                        break;
                    }
                }
            } catch (EOFException e) { }            // end of records
            in.close();
        } catch (IOException e) {
            System.out.println("Problem with file input");
        }

        if (!found) {
            System.out.println("Course not found");
        }
    }
}`,
        explanation: 'The record format (code, name) as consecutive writeUTF pairs drives everything: the reader consumes two UTFs per iteration, keeping pairs aligned. The search is linear over file records with two exits — a match (equals, print, break) or the EOFException signalling the records are exhausted. Storing and searching in one run keeps the demo self-contained; splitting write and read into separate runs is equally correct.',
      },
    },
    {
      id: 'l7q2',
      title: 'Q2 — Save a web page to index.htm',
      statement: 'The given code reads a web page via URLConnection into a Scanner. Write the contents of the web page into a text file named index.htm.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The given snippet already builds the **input** side (URL → stream → Scanner). You add the **output** side: a PrintWriter to index.htm, and a read-write loop connecting them.' },
        { level: 2, label: 'Approach', text: 'After `Scanner in = new Scanner(stream)`, open `PrintWriter out = new PrintWriter(new FileOutputStream("index.htm"))` in the same try. Then `while (in.hasNextLine()) out.println(in.nextLine());` and close both.' },
        { level: 3, label: 'Architecture', text: 'One try block guards both streams: URL errors and IO errors both surface as IOException, caught together. The copy loop is the read-line/write-line pipeline from Q3 — hasNextLine as the end-of-file test. The only new idea is that a Scanner can wrap ANY InputStream, not just files or System.in: the web page is just another character stream once openConnection gives you the InputStream.' },
        { level: 4, label: 'Skeleton', text: 'URL u = new URL("http://www.fsktm.um.edu.my");\nURLConnection cnn = u.openConnection();\nInputStream stream = cnn.getInputStream();\nScanner in = new Scanner(stream);\nPrintWriter out = new PrintWriter(new FileOutputStream("index.htm"));\nwhile (in.hasNextLine())\n    out.println(in.nextLine());\nin.close();\nout.close();' },
      ],
      answer: {
        code:
`import java.util.Scanner;
import java.net.URL;
import java.io.InputStream;
import java.net.URLConnection;
import java.io.PrintWriter;
import java.io.FileOutputStream;
import java.io.IOException;

public class SaveWebPage {
    public static void main(String[] args) {
        try {
            URL u = new URL("http://www.fsktm.um.edu.my");
            URLConnection cnn = u.openConnection();
            InputStream stream = cnn.getInputStream();
            Scanner in = new Scanner(stream);

            PrintWriter out =
                new PrintWriter(new FileOutputStream("index.htm"));

            while (in.hasNextLine()) {
                out.println(in.nextLine());
            }

            in.close();
            out.close();
            System.out.println("Web page saved to index.htm");
        } catch (IOException e) {
            System.out.println("IO Error: " + e.getMessage());
        }
    }
}`,
        explanation: 'The insight worth keeping: Scanner wraps any InputStream, so a web page, a file and the keyboard all read identically — hasNextLine/nextLine work unchanged. The output side is the ordinary PrintWriter ritual. Both streams live in one try since URL connection failures and file failures both raise IOException. close() on the PrintWriter is essential — the buffered page text reaches index.htm only when it flushes.',
      },
    },
    {
      id: 'l7q5',
      title: 'Q5 — Read person.dat records (name, age, gender)',
      statement: 'Read data from binary file person.dat: the file starts with an int holding the number of records, then repeated records of writeUTF(name), writeInt(age), writeChar(gender). Display name, age and gender (M – Male, F – Female) in ascending order sorted by name.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The count-first format is a gift: read the int, then loop **exactly that many times** reading the three fields in order. The sort then happens on arrays in memory, not in the file.' },
        { level: 2, label: 'Approach', text: 'Read `int count = in.readInt()`, then arrays `String[] name = new String[count]; int[] age; char[] gender;` filled by readUTF/readInt/readChar per record. Sort the three **parallel arrays** by name (bubble sort swapping all three together), then print with the M/F expansion.' },
        { level: 3, label: 'Architecture', text: 'Parallel arrays keep related data in lockstep — the sort must swap name[i], age[i] AND gender[i] in the same pass or the records scramble. The file format dictates the read order exactly: count first, then (UTF, int, char) triples — mismatched reads decode garbage. The record-into-arrays step and the sort/print step are cleanly separable: read everything, close the file, then sort memory.' },
        { level: 4, label: 'Skeleton', text: 'int count = in.readInt();\nString[] name = new String[count];\nint[] age = new int[count];\nchar[] gender = new char[count];\nfor (int i = 0; i < count; i++) {\n    name[i] = in.readUTF();\n    age[i] = in.readInt();\n    gender[i] = in.readChar();\n}\n// bubble sort by name[i].compareTo(name[j]) — swap ALL THREE arrays\n// print: gender[i] == \'M\' ? "Male" : "Female"' },
      ],
      answer: {
        code:
`import java.io.ObjectInputStream;
import java.io.FileInputStream;
import java.io.IOException;

public class ReadPersons {
    public static void main(String[] args) {
        String[] name = null;
        int[] age = null;
        char[] gender = null;

        try {
            ObjectInputStream in =
                new ObjectInputStream(new FileInputStream("person.dat"));

            int count = in.readInt();          // records announced upfront
            name = new String[count];
            age = new int[count];
            gender = new char[count];

            for (int i = 0; i < count; i++) {
                name[i] = in.readUTF();
                age[i] = in.readInt();
                gender[i] = in.readChar();
            }
            in.close();
        } catch (IOException e) {
            System.out.println("Problem with file input");
            return;
        }

        // bubble sort by name - parallel arrays swap together
        for (int pass = 1; pass < name.length; pass++) {
            for (int i = 0; i < name.length - 1; i++) {
                if (name[i].compareTo(name[i + 1]) > 0) {
                    String tn = name[i]; name[i] = name[i + 1]; name[i + 1] = tn;
                    int ta = age[i];  age[i] = age[i + 1];  age[i + 1] = ta;
                    char tg = gender[i]; gender[i] = gender[i + 1]; gender[i + 1] = tg;
                }
            }
        }

        for (int i = 0; i < name.length; i++) {
            System.out.println(name[i] + ", " + age[i] + ", "
                + (gender[i] == 'M' ? "Male" : "Female"));
        }
    }
}`,
        explanation: 'The count-first record format means no EOFException gymnastics — readInt announces exactly how many (UTF, int, char) triples follow, and the loop runs a known count. The sort is bubble sort over PARALLEL arrays: all three swap together, or ages detach from names. compareTo on the names drives the ascending order, and the print expands M/F to Male/Female as the display step — file format, sort logic and presentation kept as three clean stages.',
      },
    },
    {
      id: 'l7q6',
      title: 'Q6 — Merge product.txt and order.txt',
      statement: 'product.txt holds ProductID, ProductName, ProductPrice per line (comma-separated). order.txt holds OrderID, ProductID, OrderQuantity. Display ProductID, ProductName, OrderQuantity, PricePerUnit and TotalPrice for each order. Use String.split(), Integer.parseInt(String) and Double.parseDouble(String).',
      hints: [
        { level: 1, label: 'Nudge', text: 'Two text files, one merge: for each ORDER line, find the matching PRODUCT line by ID and combine the fields. The parsing tools are given — split on the comma, parse numbers with the wrapper methods.' },
        { level: 2, label: 'Approach', text: 'Read product.txt into arrays (id[], name[], price[]) using split(",") and parseDouble. Then for each order line: split it, **linear-search** the product arrays for the matching ID, compute total = quantity × price, and printf the merged row.' },
        { level: 3, label: 'Architecture', text: 'Load-then-merge: products fully in memory first (they are the lookup table), orders streamed one line at a time. split(",") returns a String[] whose pieces still need TYPE conversion — parseInt for IDs/quantities, parseDouble for prices — exactly the wrapper-class lesson from Chapter 8\'s notes used at its Chapter 7 natural home. The inner search runs over the arrays; print headers once, then one printf per order.' },
        { level: 4, label: 'Skeleton', text: 'while (in.hasNextLine()) {\n    String[] p = in.nextLine().split(",");\n    // id[k] = p[0]; name[k] = p[1]; price[k] = Double.parseDouble(p[2]);\n}\n// per order line:\nString[] o = line.split(",");\nint qty = Integer.parseInt(o[2]);\n// find k with id[k].equals(o[1]); total = qty * price[k];\nSystem.out.printf("%-10s%-20s%-10d%-12.2f%.2f%n", ...);' },
      ],
      answer: {
        code:
`import java.util.Scanner;
import java.io.FileInputStream;
import java.io.FileNotFoundException;

public class MergeOrder {
    public static void main(String[] args) {
        String[] prodId = new String[100];
        String[] prodName = new String[100];
        double[] prodPrice = new double[100];
        int productCount = 0;

        try {
            // load the product table into memory
            Scanner pin =
                new Scanner(new FileInputStream("product.txt"));
            while (pin.hasNextLine()) {
                String[] p = pin.nextLine().split(",");
                prodId[productCount] = p[0];
                prodName[productCount] = p[1];
                prodPrice[productCount] = Double.parseDouble(p[2]);
                productCount++;
            }
            pin.close();

            // stream orders and merge
            Scanner oin =
                new Scanner(new FileInputStream("order.txt"));
            System.out.printf("%-10s%-20s%-10s%-14s%s%n",
                "ProdID", "Name", "Qty", "Price/Unit", "Total");

            while (oin.hasNextLine()) {
                String[] o = oin.nextLine().split(",");
                String orderId = o[0];
                String wantedId = o[1];
                int qty = Integer.parseInt(o[2]);

                for (int k = 0; k < productCount; k++) {
                    if (prodId[k].equals(wantedId)) {
                        double total = qty * prodPrice[k];
                        System.out.printf("%-10s%-20s%-10d%-14.2f%.2f%n",
                            prodId[k], prodName[k], qty,
                            prodPrice[k], total);
                        break;
                    }
                }
            }
            oin.close();
        } catch (FileNotFoundException e) {
            System.out.println("File was not found");
        }
    }
}`,
        explanation: 'Load-then-merge: the product file becomes three parallel arrays (the lookup table), then each order line is split, its product ID searched in the table, and the row assembled. split(",") yields String pieces, so the numbers need the wrapper conversions — Integer.parseInt for the quantity, Double.parseDouble for the price — the tools the question names. The total is just qty × price, and the printf columns give the report its shape.',
      },
    },
    {
      id: 'l7q3',
      title: 'Q3 — Reverse each line into a new file',
      statement: 'Replace each line of a text file with its reverse, saving to a new file reverse.txt.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Read line by line (BufferedReader.readLine with the null check), reverse each line (the Tutorial 4 backwards walk), write with PrintWriter — all inside try/catch.' },
        { level: 2, label: 'Approach', text: 'Open BOTH streams (input + output) in one try. `while ((line = reader.readLine()) != null) { build reversed; out.println(reversed); }` then close both.' },
        { level: 3, label: 'Architecture', text: 'Two streams live side by side — reading from one, writing to the other — which is why both sets of imports and both exceptions appear. Reversal reuses the charAt backwards loop, accumulated into a String before println. The while-read-null pattern is BufferedReader\'s end-of-file idiom; writing the reversed line immediately keeps memory O(1).' },
        { level: 4, label: 'Skeleton', text: 'BufferedReader reader = new BufferedReader(new FileReader("input.txt"));\nPrintWriter out = new PrintWriter(new FileOutputStream("reverse.txt"));\nString line;\nwhile ((line = reader.readLine()) != null) {\n    String rev = "";\n    for (int i = line.length() - 1; i >= 0; i--)\n        rev += line.charAt(i);\n    out.println(rev);\n}\nreader.close(); out.close();' },
      ],
      answer: {
        code:
`import java.io.BufferedReader;
import java.io.FileReader;
import java.io.PrintWriter;
import java.io.FileOutputStream;
import java.io.IOException;

public class ReverseFile {
    public static void main(String[] args) {
        try {
            BufferedReader reader =
                new BufferedReader(new FileReader("input.txt"));
            PrintWriter out =
                new PrintWriter(new FileOutputStream("reverse.txt"));

            String line;
            while ((line = reader.readLine()) != null) {
                String rev = "";
                for (int i = line.length() - 1; i >= 0; i--) {
                    rev += line.charAt(i);
                }
                out.println(rev);
            }

            reader.close();
            out.close();
        } catch (IOException e) {
            System.out.println("Error processing files");
        }
    }
}`,
        explanation: 'The copy-with-transform pipeline: read a line, transform it, write it, repeat. The end-of-file signal is readLine() returning null (not hasNextLine — that is Scanner\'s idiom). Reversal is the backwards charAt walk; println writes one reversed line per source line, preserving the line structure. Both streams close at the end — skipping out.close() could lose the final buffered lines.',
      },
    },
    {
      id: 'l7q4',
      title: 'Q4 — Characters, words and lines in a file',
      statement: 'Display the number of characters, words and lines in a text file. Assume each word is separated by one space.',
      hints: [
        { level: 1, label: 'Nudge', text: 'One pass with three counters: lines (one per readLine), words (spaces + 1 per line, by the one-space assumption), characters (each line\'s length — add 1 per line for the newline if you count it).' },
        { level: 2, label: 'Approach', text: 'Read with BufferedReader line by line. `lines++; chars += line.length(); words += countSpaces(line) + 1;` where countSpaces loops charAt comparing to \' \' — guarding the empty-line case (no words).' },
        { level: 3, label: 'Architecture', text: 'The "one space between words" assumption makes word counting combinatorial: a line with k spaces has k+1 words — but an EMPTY line has 0. The character count needs a decision: count the newline itself or not (state your convention — line.length() counts visible characters only). All three counters update in the same single loop — one traversal, no arrays.' },
        { level: 4, label: 'Skeleton', text: 'int lines = 0, words = 0, chars = 0;\nwhile ((line = reader.readLine()) != null) {\n    lines++;\n    chars += line.length();\n    if (!line.isEmpty()) {\n        int spaces = 0;\n        for (int i = 0; i < line.length(); i++)\n            if (line.charAt(i) == \' \') spaces++;\n        words += spaces + 1;\n    }\n}' },
      ],
      answer: {
        code:
`import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class FileStats {
    public static void main(String[] args) {
        int lines = 0;
        int words = 0;
        int chars = 0;

        try {
            BufferedReader reader =
                new BufferedReader(new FileReader("input.txt"));
            String line;
            while ((line = reader.readLine()) != null) {
                lines++;
                chars += line.length();

                if (!line.isEmpty()) {
                    int spaces = 0;
                    for (int i = 0; i < line.length(); i++) {
                        if (line.charAt(i) == ' ') {
                            spaces++;
                        }
                    }
                    words += spaces + 1;    // k spaces -> k+1 words
                }
            }
            reader.close();
        } catch (IOException e) {
            System.out.println("Error reading file");
        }

        System.out.println("Lines: " + lines);
        System.out.println("Words: " + words);
        System.out.println("Characters: " + chars);
    }
}`,
        explanation: 'Three counters, one traversal. Lines come free from readLine (one call per line until null). Characters accumulate each line\'s length — a visible-characters convention (add lines if you want to count newlines). Words use the one-space rule: a non-empty line with k spaces holds k+1 words, with the isEmpty guard preventing empty lines from contributing a phantom word.',
      },
    },
  ],
};
