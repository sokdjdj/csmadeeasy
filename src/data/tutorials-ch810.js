// Tutorial Guide — Tutorials 8-10 and Labs 8-10 (WIX1002, Chapters 8-10)

export const tutorial8 = {
  id: 'tutorial8',
  title: 'Tutorial 8 — Class',
  subtitle: 'Class design drills: Student, Digit multiplication, 2-D coordinates, overloaded payments, a connection counter.',
  questions: [
    {
      id: 't8q1',
      title: 'Q1 — The Student class skeleton',
      statement: 'Define a class Student with an instance variable for the contact number, constructors (one initialising to null, one from a parameter), accessor and mutator, a display method, and tester statements that create an object and change the contact via the mutator.',
      hints: [
        { level: 1, label: 'Nudge', text: 'This is the full Chapter 8 anatomy in one class: **private instance variable, two constructors (overloaded), accessor, mutator, display, and a tester**.' },
        { level: 2, label: 'Approach', text: '`private String contactNo;` — `public Student() { contactNo = null; }` — `public Student(String c) { contactNo = c; }` — `public String getContactNo()` / `public void setContactNo(String c)` — `public void display()`. Tester: `Student s = new Student(); s.setContactNo("0123456789");`' },
        { level: 3, label: 'Architecture', text: 'The two constructors are method overloading in action — same name (the class name), different parameter lists; Java picks by the arguments at `new`. The instance variable is private per encapsulation; all access flows through the public get/set pair. The tester exercises the no-arg constructor, then the mutator — proving the object\'s state can change after creation.' },
        { level: 4, label: 'Skeleton', text: 'public class Student {\n    private String contactNo;\n\n    public Student() { contactNo = null; }\n    public Student(String c) { contactNo = c; }\n\n    public String getContactNo() { return contactNo; }\n    public void setContactNo(String c) { contactNo = c; }\n    public void display() {\n        System.out.println("Contact: " + contactNo);\n    }\n}' },
      ],
      answer: {
        code:
`public class Student {
    private String contactNo;               // encapsulated state

    public Student() {                      // no-argument constructor
        contactNo = null;
    }

    public Student(String c) {              // parameterised constructor
        contactNo = c;
    }

    public String getContactNo() {          // accessor
        return contactNo;
    }

    public void setContactNo(String c) {    // mutator
        contactNo = c;
    }

    public void display() {
        System.out.println("Contact number: " + contactNo);
    }
}

// Tester
public class TestStudent {
    public static void main(String[] args) {
        Student s = new Student();
        s.display();                        // Contact number: null

        s.setContactNo("0123456789");       // change via mutator
        s.display();                        // Contact number: 0123456789
    }
}`,
        explanation: 'The complete class anatomy: private data, overloaded constructors (selected by the argument list at new), the accessor/mutator pair as the only door to the data, and a display method. The tester demonstrates both construction paths and the mutator changing state after creation — the encapsulated style the course requires.',
      },
    },
    {
      id: 't8q2',
      title: 'Q2 — Digit class with digit multiplication',
      statement: 'Define a class Digit storing a number, with a constructor assigning the parameter, a digitMultiplication method returning the product of the digits (1345 → 60), a display method, and a tester that shows the digit multiplication of 4567.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The class wraps ONE number; the method applies the **digit-extraction pattern** (% 10 and / 10) with a **product** accumulator instead of a sum. Start the product at 1, not 0!' },
        { level: 2, label: 'Approach', text: '`private int number;` constructor assigns it. `public int digitMultiplication() { int product = 1; int n = number; while (n > 0) { product *= n % 10; n /= 10; } return product; }` — display prints it; tester news up Digit(4567) and calls display.' },
        { level: 3, label: 'Architecture', text: 'The accumulator starts at **1** (multiplicative identity) — starting at 0 would zero everything. A local copy n protects the instance variable from the destructive division loop. 4×5×6×7 = 840 for the tester. The method has no parameters — the data comes from the object\'s own state; that is what distinguishes a method from the Chapter 6 static functions.' },
        { level: 4, label: 'Skeleton', text: 'public class Digit {\n    private int number;\n\n    public Digit(int n) { number = n; }\n\n    public int digitMultiplication() {\n        int product = 1;\n        int n = number;                 // protect the field\n        while (n > 0) {\n            product *= n % 10;\n            n = n / 10;\n        }\n        return product;\n    }\n\n    public void display() { ... }\n}' },
      ],
      answer: {
        code:
`public class Digit {
    private int number;

    public Digit(int n) {
        number = n;
    }

    public int digitMultiplication() {
        int product = 1;              // multiplicative identity
        int n = number;               // local copy - field survives
        while (n > 0) {
            product *= n % 10;        // take last digit
            n = n / 10;               // remove it
        }
        return product;
    }

    public void display() {
        System.out.println("Digit multiplication of "
            + number + " is " + digitMultiplication());
    }
}

// Tester
public class TestDigit {
    public static void main(String[] args) {
        Digit d = new Digit(4567);
        d.display();      // Digit multiplication of 4567 is 840
    }
}`,
        explanation: 'Two patterns combine inside a class: the digit-extraction loop from Chapter 4 and a product accumulator seeded at 1. The local copy n is essential — dividing the instance variable directly would destroy the object\'s state as a side effect. 4×5×6×7 = 840. display() calling digitMultiplication() internally shows methods composing within the class.',
      },
    },
    {
      id: 't8q3',
      title: 'Q3 — 2-D coordinate class',
      statement: 'Create a class representing the 2-dimension coordinate system: constructors, instance variables, accessor and mutator methods, and an output method displaying the x-coordinate and y-coordinate.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The full Chapter 8 checklist applied to two little numbers: **private int x, y**, a no-arg constructor, a parameterised constructor, get/set pairs for BOTH fields, and a display method.' },
        { level: 2, label: 'Approach', text: '`private int x, y;` — `public Point() { x = 0; y = 0; }` — `public Point(int x, int y) { this.x = x; this.y = y; }` (this disambiguates!) — `getX/setX`, `getY/setY` — `display()` prints both coordinates.' },
        { level: 3, label: 'Architecture', text: 'The parameterised constructor is the this-keyword\'s natural stage: parameters named x and y collide with the fields, so `this.x = x` is required, not optional. Two accessor/mutator pairs (one per field) follow the one-method-per-field convention; the display method composes them into the "(x, y)" format. A tester exercising both constructors and a mutator completes the anatomy.' },
        { level: 4, label: 'Skeleton', text: 'public class Point {\n    private int x, y;\n\n    public Point() { x = 0; y = 0; }\n    public Point(int x, int y) { this.x = x; this.y = y; }\n\n    public int getX() { return x; }\n    public void setX(int x) { this.x = x; }\n    public int getY() { return y; }\n    public void setY(int y) { this.y = y; }\n\n    public void display() {\n        System.out.println("(" + x + ", " + y + ")");\n    }\n}' },
      ],
      answer: {
        code:
`public class Point {
    private int x;
    private int y;

    public Point() {
        x = 0;
        y = 0;
    }

    public Point(int x, int y) {
        this.x = x;        // this.x = field, x = parameter
        this.y = y;
    }

    public int getX() { return x; }
    public void setX(int x) { this.x = x; }

    public int getY() { return y; }
    public void setY(int y) { this.y = y; }

    public void display() {
        System.out.println("(" + x + ", " + y + ")");
    }
}

// Tester
public class TestPoint {
    public static void main(String[] args) {
        Point origin = new Point();
        Point p = new Point(3, 4);

        origin.display();        // (0, 0)
        p.display();             // (3, 4)

        p.setX(10);
        p.display();             // (10, 4)
    }
}`,
        explanation: 'The complete class anatomy on the smallest possible state. The this keyword earns its keep in the two-argument constructor — parameter x and field x share a name, and this.x = x is the only correct assignment. The accessor/mutator pairs expose each coordinate separately (encapsulation), the no-arg constructor fixes a sensible origin default, and the tester walks through construction, defaulting and mutation.',
      },
    },
    {
      id: 't8q4',
      title: 'Q4 — Payment class with overloaded methods',
      statement: 'Create a class Payment accepting cash (amount), cheque (amount + cheque number) and credit card (amount + holder + cardType + expiration + validation code) payments. Use the same method name for all three.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The phrase "same method name" is the textbook trigger for **method overloading** — one name, three parameter lists.' },
        { level: 2, label: 'Approach', text: 'Store what varies per type. Three `pay(...)` methods: `pay(double amount)`, `pay(double amount, int chequeNo)`, `pay(double amount, String holder, String cardType, String expiry, int code)` — differing parameter COUNT makes them legal overloads.' },
        { level: 3, label: 'Architecture', text: 'Each overload handles one payment flavour with exactly the data that flavour needs — the compiler selects by argument count/types at the call site. Instance variables cover the union (amount, chequeNo, holder, cardType, expiry, code), with each pay initialising only its own subset. The display/printout shows which method ran, proving the dispatch.' },
        { level: 4, label: 'Skeleton', text: 'public void pay(double amount) { ... }\npublic void pay(double amount, int chequeNo) { ... }\npublic void pay(double amount, String holder,\n                String cardType, String expiry, int code) { ... }' },
      ],
      answer: {
        code:
`public class Payment {
    private double amount;
    private int chequeNo;
    private String holder;
    private String cardType;
    private String expiry;
    private int code;

    // cash
    public void pay(double amount) {
        this.amount = amount;
        System.out.printf("Cash payment: %.2f%n", amount);
    }

    // cheque
    public void pay(double amount, int chequeNo) {
        this.amount = amount;
        this.chequeNo = chequeNo;
        System.out.printf("Cheque payment: %.2f (cheque %d)%n",
            amount, chequeNo);
    }

    // credit card
    public void pay(double amount, String holder,
                    String cardType, String expiry, int code) {
        this.amount = amount;
        this.holder = holder;
        this.cardType = cardType;
        this.expiry = expiry;
        this.code = code;
        System.out.printf("Credit card payment: %.2f (%s %s exp %s)%n",
            amount, holder, cardType, expiry);
    }
}

// Tester
public class TestPayment {
    public static void main(String[] args) {
        Payment p = new Payment();
        p.pay(50.0);                                   // cash
        p.pay(120.0, 12345);                           // cheque
        p.pay(99.9, "Ali", "Visa", "12/28", 999);      // credit card
    }
}`,
        explanation: 'One method name, three signatures — parameter count (1, 2, 5) makes every overload distinct, and the compiler binds each call by its argument list. `this.amount = amount` disambiguates the field from the parameter where names collide. The same Payment object can serve all three flows; which pay runs is decided entirely at the call site.',
      },
    },
    {
      id: 't8q5',
      title: 'Q5 — Connection counter (static variable)',
      statement: 'Create a class Connection that tracks the number of connections to a server: each object created establishes a connection. Include a disconnect method and a display method for the current number of connections.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The count must be shared by ALL objects — one copy for the whole class. That is the definition of a **static variable**.' },
        { level: 2, label: 'Approach', text: '`private static int count = 0;` — the constructor does `count++`. `public void disconnect() { count--; }` — `public void display() { System.out.println("Connections: " + count); }`' },
        { level: 3, label: 'Architecture', text: 'Each new Connection() runs the constructor, which increments the single shared count — objects "communicating" through class-level state, the lecture\'s stated purpose of static variables. disconnect decrements; display reads the current value. Note the tester can create several objects and any one of them reports the same total — proof the variable belongs to the class, not the instances.' },
        { level: 4, label: 'Skeleton', text: 'public class Connection {\n    private static int count = 0;\n\n    public Connection() { count++; }\n\n    public void disconnect() { count--; }\n\n    public void display() {\n        System.out.println("Connections: " + count);\n    }\n}' },
      ],
      answer: {
        code:
`public class Connection {
    private static int count = 0;    // ONE copy for the whole class

    public Connection() {
        count++;                     // every creation = one connection
    }

    public void disconnect() {
        count--;
    }

    public void display() {
        System.out.println("Connections: " + count);
    }
}

// Tester
public class TestConnection {
    public static void main(String[] args) {
        Connection a = new Connection();
        Connection b = new Connection();
        Connection c = new Connection();
        a.display();         // Connections: 3

        b.disconnect();
        c.display();         // Connections: 2
    }
}`,
        explanation: 'The static variable is the design: `private static int count` exists once per CLASS, so every constructor call increments the same number and any object\'s display() reports the shared total. Creating three objects gives 3; one disconnect() gives 2 — behaviour impossible with a normal instance variable, where each object would count only itself.',
      },
    },
  ],
};

export const lab8 = {
  id: 'lab8',
  title: 'Lab 8 — Class',
  subtitle: 'Number array handler, BankAccount, WeightCalculator, Fraction with GCD, burger stalls with a static total.',
  questions: [
    {
      id: 'l8q1',
      title: 'Q1 — Number class with an integer array',
      statement: 'Define a class Number handling an integer array with three constructors: Number() generates 10 random ints (0–100); Number(int size) generates size random ints; Number(int size, int max) generates size ints within 0–max. Provide display methods: all items, even numbers, prime numbers, maximum, minimum, average, and square numbers.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Three **overloaded constructors** share the class name with different parameter lists — the compiler picks by arguments. Store the array once; every display method loops over it.' },
        { level: 2, label: 'Approach', text: 'Field: `private int[] num;` Constructors: no-arg fills 10 values with nextInt(101); (size) fills size values; (size, max) fills with nextInt(max+1). Methods: displayAll, displayEven (num[i] % 2 == 0), displayPrime (trial division per element), displayMax/Min (seed from num[0]), displayAverage ((double) sum/length), displaySquare (i*i == n pattern).' },
        { level: 3, label: 'Architecture', text: 'Constructor overloading mirrors the Chapter 8 payment pattern — same name, different parameter counts, each initialising state differently. Two-argument (size, max) can reuse one-arg logic via `this(size)` then regenerate with the max — or just duplicate the loop (clearer at this level). Each analysis method is standalone and stateless beyond reading the field: max/min seed from num[0], the prime test is a boolean-flag inner loop, and the square test reuses the overshoot pattern.' },
        { level: 4, label: 'Skeleton', text: 'public Number() { fill(10, 100); }\npublic Number(int size) { fill(size, 100); }\npublic Number(int size, int max) { fill(size, max); }\nprivate void fill(int size, int max) {\n    num = new int[size];\n    for (int i = 0; i < size; i++)\n        num[i] = r.nextInt(max + 1);\n}\n// then: displayAll(), displayEven(), displayPrime(),\n// displayMax(), displayMin(), displayAverage(), displaySquare()' },
      ],
      answer: {
        code:
`import java.util.Random;

public class Number {
    private int[] num;

    // three overloaded constructors
    public Number() {
        fill(10, 100);
    }

    public Number(int size) {
        fill(size, 100);
    }

    public Number(int size, int max) {
        fill(size, max);
    }

    private void fill(int size, int max) {
        Random r = new Random();
        num = new int[size];
        for (int i = 0; i < num.length; i++) {
            num[i] = r.nextInt(max + 1);   // 0 to max inclusive
        }
    }

    public void displayAll() {
        for (int i = 0; i < num.length; i++) {
            System.out.print(num[i] + " ");
        }
        System.out.println();
    }

    public void displayEven() {
        for (int i = 0; i < num.length; i++) {
            if (num[i] % 2 == 0) {
                System.out.print(num[i] + " ");
            }
        }
        System.out.println();
    }

    public void displayPrime() {
        for (int i = 0; i < num.length; i++) {
            if (isPrime(num[i])) {
                System.out.print(num[i] + " ");
            }
        }
        System.out.println();
    }

    private boolean isPrime(int n) {
        if (n < 2) return false;
        for (int d = 2; d < n; d++) {
            if (n % d == 0) return false;
        }
        return true;
    }

    public void displayMax() {
        int max = num[0];
        for (int i = 1; i < num.length; i++) {
            if (num[i] > max) max = num[i];
        }
        System.out.println("Maximum: " + max);
    }

    public void displayMin() {
        int min = num[0];
        for (int i = 1; i < num.length; i++) {
            if (num[i] < min) min = num[i];
        }
        System.out.println("Minimum: " + min);
    }

    public void displayAverage() {
        int sum = 0;
        for (int i = 0; i < num.length; i++) {
            sum += num[i];
        }
        System.out.printf("Average: %.2f%n", (double) sum / num.length);
    }

    public void displaySquare() {
        for (int i = 0; i < num.length; i++) {
            int root = 0;
            while (root * root < num[i]) {
                root++;
            }
            if (root * root == num[i]) {
                System.out.print(num[i] + " ");
            }
        }
        System.out.println();
    }
}

// Tester
public class TestNumber {
    public static void main(String[] args) {
        Number a = new Number();        // 10 values, 0-100
        Number b = new Number(5);       // 5 values, 0-100
        Number c = new Number(4, 50);   // 4 values, 0-50

        a.displayAll();
        a.displayEven();
        a.displayPrime();
        a.displayMax();
        a.displayMin();
        a.displayAverage();
        a.displaySquare();
    }
}`,
        explanation: 'Constructor overloading with a shared private fill(size, max) helper — each public constructor just picks the defaults the question fixes. The analysis methods are all Chapter 4/5 patterns wrapped as instance methods: the max/min seed from num[0], isPrime is a private helper (itself a class-design lesson), and the square test overshoots to the first root ≥ n then checks equality. The Tester shows the three constructor calls from the question verbatim.',
      },
    },
    {
      id: 'l8q2',
      title: 'Q2 — BankAccount class',
      statement: 'Define BankAccount: open a saving account with name, IC/passport number and deposit amount. Include deposit and withdraw methods and a display of the current balance. Write a Tester.',
      hints: [
        { level: 1, label: 'Nudge', text: 'State: name, ic, balance (a **double** — money). Behaviour: deposit(amount), withdraw(amount), display(). The constructor takes the opening data; deposit sets the opening balance.' },
        { level: 2, label: 'Approach', text: 'Constructor stores name and ic and initialises balance to 0. `deposit(double amt) { balance += amt; }` — `withdraw(double amt) { balance -= amt; }` — display prints the balance with %.2f. The opening deposit is just the first deposit() call.' },
        { level: 3, label: 'Architecture', text: 'The deposit method doubles as the opening deposit — no special constructor parameter needed (though a three-argument constructor is equally valid). balance stays private; the ONLY ways to change it are deposit and withdraw — exactly the encapsulation contract. A production version would guard withdraw against overdraft; the core answer keeps the arithmetic visible.' },
        { level: 4, label: 'Skeleton', text: 'public BankAccount(String name, String ic) {\n    this.name = name; this.ic = ic; balance = 0;\n}\npublic void deposit(double amt) { balance += amt; }\npublic void withdraw(double amt) { balance -= amt; }\npublic void display() {\n    System.out.printf("Balance: %.2f%n", balance);\n}' },
      ],
      answer: {
        code:
`public class BankAccount {
    private String name;
    private String ic;
    private double balance;

    public BankAccount(String name, String ic) {
        this.name = name;          // this disambiguates field vs parameter
        this.ic = ic;
        balance = 0;
    }

    public void deposit(double amount) {
        balance += amount;
    }

    public void withdraw(double amount) {
        if (amount > balance) {
            System.out.println("Insufficient balance");
        } else {
            balance -= amount;
        }
    }

    public void display() {
        System.out.printf("%s (%s) balance: %.2f%n",
            name, ic, balance);
    }
}

// Tester
public class TestBankAccount {
    public static void main(String[] args) {
        BankAccount acc =
            new BankAccount("Ali", "900101141234");

        acc.deposit(500.0);       // opening deposit
        acc.display();            // balance: 500.00

        acc.deposit(250.0);
        acc.withdraw(100.0);
        acc.display();            // balance: 650.00

        acc.withdraw(10000.0);    // rejected
        acc.display();            // still 650.00
    }
}`,
        explanation: 'Classic encapsulation: balance is private and can move only through deposit/withdraw — the object enforces its own rules (here, the overdraft guard). this.name = name resolves the field/parameter name clash. Money is a double printed with %.2f. The opening deposit flows through the same deposit method as later ones — one mechanism, no special cases.',
      },
    },
    {
      id: 'l8q3',
      title: 'Q3 — WeightCalculator',
      statement: 'Define a class WeightCalculator with an input method accepting age and height, a method computing the recommended weight via (height − 100 + age/10) × 0.9, and a display of age, height and the recommended weight. Write a Tester.',
      hints: [
        { level: 1, label: 'Nudge', text: 'State: age and height (**double** — the formula divides). Behaviour: input(), calculate() (returns or computes the recommended weight), display(). The formula is given — translate it term by term.' },
        { level: 2, label: 'Approach', text: 'Fields `private int age; private double height, recommended;` — input() reads both with a Scanner; calculate() sets `recommended = (height - 100 + age / 10.0) * 0.9` — the **10.0** matters; display() prints all three. A recommended double keeps the decimal the formula produces.' },
        { level: 3, label: 'Architecture', text: 'The integer-division trap lives here: `age / 10` in pure ints truncates (25/10 = 2, losing 0.5 years\' contribution) — writing `age / 10.0` (or casting) forces decimal arithmetic. Whether calculate() returns the value or stores it in a field is a design choice; storing it keeps display() parameter-free and the three-step protocol (input → calculate → display) mirrors the Shape lab pattern.' },
        { level: 4, label: 'Skeleton', text: 'public class WeightCalculator {\n    private int age;\n    private double height, recommended;\n\n    public void input(Scanner in) {\n        age = in.nextInt();\n        height = in.nextDouble();\n    }\n    public void calculate() {\n        recommended = (height - 100 + age / 10.0) * 0.9;\n    }\n    public void display() { ... }\n}' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class WeightCalculator {
    private int age;
    private double height;
    private double recommended;

    public void input(Scanner in) {
        System.out.print("Enter age: ");
        age = in.nextInt();
        System.out.print("Enter height (cm): ");
        height = in.nextDouble();
    }

    public void calculate() {
        recommended = (height - 100 + age / 10.0) * 0.9;
    }

    public void display() {
        System.out.println("Age: " + age
            + ", Height: " + height
            + String.format(", Recommended weight: %.2f", recommended));
    }
}

// Tester
public class TestWeightCalculator {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        WeightCalculator wc = new WeightCalculator();

        wc.input(in);
        wc.calculate();
        wc.display();
    }
}`,
        explanation: 'The formula maps statement-by-statement — with one landmine: age / 10 in pure integers truncates (age 25 → 2, not 2.5), so age / 10.0 keeps the fractional contribution and the result honest. The class stores all three values; calculate() fills the third so display() can report without parameters. The Tester runs the input → calculate → display protocol the chapter\'s labs all share.',
      },
    },
    {
      id: 'l8q4',
      title: 'Q4 — Fraction reduced to lowest terms',
      statement: 'Define a class Fraction with an input method reading the numerator and denominator, mutator/accessor pairs for both, and a display method showing the fraction reduced to lowest terms (use the GCD). Write a Tester.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Two known patterns assemble: the **Euclidean GCD** (Lab 6) and the class anatomy (accessors/mutators). Reduction = divide both parts by their GCD.' },
        { level: 2, label: 'Approach', text: 'Fields `private int num, den;` — input() reads both; mutators setNum/setDen, accessors getNum/getDen; `private int gcd(int a, int b)` (the Euclid loop); display() computes g = gcd(num, den) and prints (num/g)/(den/g).' },
        { level: 3, label: 'Architecture', text: 'gcd is a **private helper** — students of the class never call it, display() uses it internally; that is the visibility lesson (private for internals, public for the interface). The display divides BOTH parts by the same g, which is what "lowest terms" means. Guard the degenerate case den == 0 if your spec cares; gcd handles negatives via Math.abs if needed.' },
        { level: 4, label: 'Skeleton', text: 'private int gcd(int a, int b) {\n    while (b != 0) {\n        int r = a % b;\n        a = b;\n        b = r;\n    }\n    return a;\n}\npublic void display() {\n    int g = gcd(num, den);\n    System.out.println(num / g + "/" + den / g);\n}' },
      ],
      answer: {
        code:
`import java.util.Scanner;

public class Fraction {
    private int num;
    private int den;

    public Fraction() {
        num = 0;
        den = 1;
    }

    public void input(Scanner in) {
        System.out.print("Enter numerator and denominator: ");
        num = in.nextInt();
        den = in.nextInt();
    }

    public int getNum() { return num; }
    public void setNum(int n) { num = n; }

    public int getDen() { return den; }
    public void setDen(int d) { den = d; }

    // private helper - internal machinery, not part of the interface
    private int gcd(int a, int b) {
        while (b != 0) {
            int r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    public void display() {
        int g = gcd(num, den);
        System.out.println(num / g + "/" + den / g);
    }
}

// Tester
public class TestFraction {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        Fraction f = new Fraction();

        f.input(in);      // e.g. 8 12
        f.display();      // 2/3
    }
}`,
        explanation: 'Reduction composes two chapters: Euclid\'s gcd (while b != 0, shift (a,b) to (b, a mod b)) and the class anatomy. The design point is gcd being PRIVATE — it is machinery the class uses internally, invisible to the tester; only the fraction interface (input, get/set, display) is public. display divides both parts by the same g: 8/12 → gcd 4 → 2/3. The no-arg constructor picks a safe default (0/1) rather than a den of 0.',
      },
    },
    {
      id: 'l8q5',
      title: 'Q5 — Game class with a rollable dice',
      statement: 'Define a class Game with a constructor accepting the player name and a method move that rolls the dice. Create a Tester with two players where the first to reach 100 or more wins.',
      hints: [
        { level: 1, label: 'Nudge', text: 'State: the player\'s **name** and running **score**. Behaviour: move() rolls one die and ADDS it to the score (returning the roll makes the game printable). The win loop lives in the Tester, not the class.' },
        { level: 2, label: 'Approach', text: 'Fields `private String name; private int score;` — constructor stores the name and zeroes the score — `public int move() { int roll = r.nextInt(6) + 1; score += roll; return roll; }` — `getScore()` and `getName()` for the Tester\'s win check.' },
        { level: 3, label: 'Architecture', text: 'The class models ONE player: it owns the name, the score, and one turn\'s action. The GAME — turn-taking and the 100 target — is the Tester\'s job: `while (a.getScore() < 100 && b.getScore() < 100) { current.move(); switch; }`. move() returning the roll lets the loop narrate each turn. The Random can be a field (each player rolls with the same generator) — its state is per-object or shared, both fine here.' },
        { level: 4, label: 'Skeleton', text: 'public class Game {\n    private String name;\n    private int score;\n\n    public Game(String name) { this.name = name; score = 0; }\n\n    public int move() {\n        int roll = r.nextInt(6) + 1;\n        score += roll;\n        return roll;\n    }\n    public int getScore() { return score; }\n    public String getName() { return name; }\n}' },
      ],
      answer: {
        code:
`import java.util.Random;

public class Game {
    private String name;
    private int score;
    private Random r = new Random();

    public Game(String name) {
        this.name = name;
        score = 0;
    }

    public int move() {
        int roll = r.nextInt(6) + 1;   // 1 to 6
        score += roll;
        return roll;
    }

    public int getScore() { return score; }
    public String getName() { return name; }
}

// Tester
public class TestGame {
    public static void main(String[] args) {
        Game player1 = new Game("Ali");
        Game player2 = new Game("Chong");
        boolean turnOne = true;

        while (player1.getScore() < 100 && player2.getScore() < 100) {
            Game current = turnOne ? player1 : player2;
            int roll = current.move();
            System.out.println(current.getName()
                + " rolls " + roll + " (" + current.getScore() + ")");
            turnOne = !turnOne;
        }

        Game winner = player1.getScore() >= 100 ? player1 : player2;
        System.out.println(winner.getName() + " wins with "
            + winner.getScore() + "!");
    }
}`,
        explanation: 'The class/player split: Game owns one player\'s identity, score and a single turn (move returns the roll so the loop can narrate). The Tester owns the match — turn alternation via a boolean flip and the < 100 exit check between turns, so a player crossing the line wins before the opponent rolls again. This is the Lab 4 dice-race structure redistributed across objects, which is exactly what Chapter 8 is for.',
      },
    },
    {
      id: 'l8q6',
      title: 'Q6 — Burger stalls with a static total',
      statement: 'Each burger stall has an ID and a burgers-sold count. A sold method increments the count by a parameter value. The class also tracks the TOTAL burgers sold across all stalls (static) and can display per-stall and total figures.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Two counters of different kinds: per-stall sold (an **instance** variable) and the grand total (a **static** variable — one copy for all stalls).' },
        { level: 2, label: 'Approach', text: '`private int sold; private static int totalSold;` — constructor takes the id and zeroes sold. `public void sold(int n) { sold += n; totalSold += n; }` — display methods print per-stall and the static total.' },
        { level: 3, label: 'Architecture', text: 'The sold method updates BOTH counters in one action — per-object state and class-level state side by side, the direct application of the static-variable lesson (objects communicating through shared class data). totalSold is readable from any instance, demonstrating that static state is visible through every object of the class.' },
        { level: 4, label: 'Skeleton', text: 'public class BurgerStall {\n    private String id;\n    private int sold;\n    private static int totalSold = 0;\n\n    public BurgerStall(String id) { this.id = id; sold = 0; }\n\n    public void sold(int n) {\n        sold += n;\n        totalSold += n;\n    }\n\n    public void display() { ... }\n    public static void displayTotal() { ... }\n}' },
      ],
      answer: {
        code:
`public class BurgerStall {
    private String id;
    private int sold;                       // per stall
    private static int totalSold = 0;       // across all stalls

    public BurgerStall(String id) {
        this.id = id;
        sold = 0;
    }

    public void sold(int count) {
        sold += count;
        totalSold += count;                 // both counters move together
    }

    public void display() {
        System.out.println("Stall " + id + " sold: " + sold);
    }

    public static void displayTotal() {
        System.out.println("Total burgers sold: " + totalSold);
    }
}

// Tester
public class TestBurgerStall {
    public static void main(String[] args) {
        BurgerStall s1 = new BurgerStall("A1");
        BurgerStall s2 = new BurgerStall("A2");
        BurgerStall s3 = new BurgerStall("A3");

        s1.sold(50);
        s2.sold(30);
        s3.sold(45);
        s1.sold(20);

        s1.display();               // Stall A1 sold: 70
        s2.display();               // Stall A2 sold: 30
        s3.display();               // Stall A3 sold: 45
        BurgerStall.displayTotal(); // Total burgers sold: 145
    }
}`,
        explanation: 'Two levels of state in one class: sold belongs to each stall object; totalSold (static) belongs to the class itself — one copy shared by every instance. The sold method updates both atomically, so the total can never drift from the sum of per-stall counts. displayTotal being static means it runs on the class, no object needed — the Chapter 8 static-method pattern.',
      },
    },
    {
      id: 'l8q7',
      title: 'Q7 — Money class: notes, coins and rounding',
      statement: 'Define a class money to calculate the number of notes and coins for a given amount. Notes: RM100, RM50, RM10, RM5, RM1. Coins: 50c, 20c, 10c, 5c. Round the amount first (10.11/10.12 → 10.10; 10.13/10.14/10.16/10.17 → 10.15; 10.18/10.19 → 10.20). Also provide addition and subtraction methods for two money objects.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Work in **cents** (int) from the start — converting 10.11 to 1011 cents avoids every floating-point trap. Rounding to the nearest 5 cents is then pure integer arithmetic; note breakdown is repeated % and /.' },
        { level: 2, label: 'Approach', text: 'Round: `cents = (int) Math.round(amount * 100); cents = (cents + 2) / 5 * 5;` — nearest-5 with .13→.15 behaviour ((13+2)/5*5 = 15). Breakdown: for each denomination D (10000, 5000, 1000, 500, 100, 50, 20, 10, 5): count = cents / D; cents %= D. add/sub return NEW money objects built from the cent difference.' },
        { level: 3, label: 'Architecture', text: 'The rounding table is nearest-5 semantics: (cents + 2) / 5 * 5 maps 1011→1010, 1013→1015, 1017→1015, 1018→1020 — verify each row against the table. The greedy breakdown works because each denomination divides the one above it cleanly. add and subtract model "returns a new object" rather than mutating — `new Money((this.cents + other.cents) / 100.0)` — keeping the operands intact, and the result is re-rounded by the constructor automatically. The display walks the denominations printing every nonzero count.' },
        { level: 4, label: 'Skeleton', text: 'private int cents;\npublic Money(double amount) {\n    cents = (int) Math.round(amount * 100);\n    cents = (cents + 2) / 5 * 5;      // nearest 5 sen\n}\npublic void display() {\n    int[] D = {10000, 5000, 1000, 500, 100, 50, 20, 10, 5};\n    String[] N = {"RM100", "RM50", "RM10", "RM5", "RM1", "50c", "20c", "10c", "5c"};\n    for (int i = 0; i < D.length; i++) {\n        int count = cents / D[i];\n        cents %= D[i];\n        if (count > 0) System.out.println(N[i] + " x " + count);\n    }\n}\npublic Money add(Money other) { return new Money((cents + other.cents) / 100.0); }' },
      ],
      answer: {
        code:
`public class Money {
    private int cents;   // all arithmetic in integer cents

    public Money(double amount) {
        cents = (int) Math.round(amount * 100);   // 10.11 -> 1011
        cents = (cents + 2) / 5 * 5;              // nearest 5 sen
    }

    private Money(int cents) {
        this.cents = cents;
    }

    public Money add(Money other) {
        return new Money(this.cents + other.cents);
    }

    public Money subtract(Money other) {
        return new Money(this.cents - other.cents);
    }

    public void display() {
        int[] denom  = {10000, 5000, 1000, 500, 100, 50, 20, 10, 5};
        String[] label = {"RM100", "RM50", "RM10", "RM5", "RM1",
                          "50c", "20c", "10c", "5c"};

        int remaining = cents;
        for (int i = 0; i < denom.length; i++) {
            int count = remaining / denom[i];
            remaining %= denom[i];
            if (count > 0) {
                System.out.println(label[i] + " x " + count);
            }
        }
    }
}

// Tester
public class TestMoney {
    public static void main(String[] args) {
        Money m = new Money(10.17);      // rounds to 10.15
        m.display();
        // RM10 x 1, 10c x 1, 5c x 1

        Money a = new Money(7.13);       // rounds to 7.15
        Money b = new Money(2.20);
        Money sum = a.add(b);
        sum.display();
        // 9.35 -> RM5 x 1, RM1 x 4, 20c x 1, 10c x 1, 5c x 1

        Money diff = a.subtract(b);
        diff.display();
        // 4.95 -> RM1 x 4, 50c x 1, 20c x 2, 5c x 1
    }
}`,
        explanation: 'Cents-first design kills the float problem: 10.11 becomes the int 1011, and everything after is exact. The rounding (cents + 2) / 5 * 5 implements the table — check it: 1011→1010, 1012→1010, 1013→1015, 1016→1015, 1017→1015, 1018→1020, 1019→1020. The greedy note/coin loop (divide, take remainder) works because Malaysian denominations nest evenly. add/subtract return NEW objects via the private cents-constructor, leaving the operands untouched — and results from double arithmetic get re-rounded by the public constructor automatically.',
      },
    },
  ],
};

export const tutorial9 = {
  id: 'tutorial9',
  title: 'Tutorial 9 — Inheritance',
  subtitle: 'getClass/instanceof methods, Organism→Animal, PaySystem hierarchy, SugarPurchase override.',
  questions: [
    {
      id: 't9q1',
      title: 'Q1 — Class comparison methods',
      statement: 'a. Write a static method compare(Student s, Teacher t) returning true if the two objects belong to the same class. b. Write a static method isClass(Student s) returning true if the object belongs to any descendent class of Person.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Two Object-class tools from the notes: **getClass()** for exact class equality, **instanceof** for "this class or any descendant".' },
        { level: 2, label: 'Approach', text: '(a) `return s.getClass() == t.getClass();` — exact match. (b) `return s instanceof Person;` — true for Person itself and every descendant.' },
        { level: 3, label: 'Architecture', text: 'The contrast IS the question: getClass() == getClass() demands the SAME exact class (a Dog and a Cat, both Animals, compare false); instanceof accepts the class or any descendant (a Student that is a Person, or a subclass of Person, returns true). Both methods are static — no calling object needed, the parameters supply the objects.' },
        { level: 4, label: 'Skeleton', text: 'public static boolean compare(Student s, Teacher t) {\n    return s.getClass() == t.getClass();\n}\npublic static boolean isClass(Student s) {\n    return s instanceof Person;\n}' },
      ],
      answer: {
        code:
`public static boolean compare(Student s, Teacher t) {
    return s.getClass() == t.getClass();   // exact class equality
}

public static boolean isClass(Student s) {
    return s instanceof Person;            // Person or any descendant
}`,
        explanation: 'getClass() returns the runtime class object — comparing two of them asks "exactly the same class?" (Dog vs Cat: false, even though both extend Animal). instanceof asks "is the object of this type OR a descendant?" — true for Person, Student, or any future subclass of Person. The two methods demonstrate the exact-vs-family distinction from the Object class notes.',
      },
    },
    {
      id: 't9q2',
      title: 'Q2 — Organism → Animal',
      statement: 'Define Organism with initial size and growth rate (constructor initialises both). Define Animal extending Organism with an extra instance variable for the amount of eating need, a constructor, and a display method showing the Animal\'s instance variables.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The child needs the parent\'s fields too — the Animal constructor must initialise inherited state, which is **super()\'s** job (or set them directly if not private).' },
        { level: 2, label: 'Approach', text: 'Organism: `protected double size, rate;` constructor assigns both. Animal: `private double eatingNeed;` — constructor calls `super(size, rate)` then assigns eatingNeed. Display prints all three — note it can READ size/rate only because they are protected (or public), not private.' },
        { level: 3, label: 'Architecture', text: 'super(size, rate) as the FIRST statement of the child constructor runs the parent\'s constructor so the inherited fields are born initialised. The display method in Animal touches parent fields — this is exactly why protected exists: private would hide them from the subclass. extends links the classes; Animal objects carry both layers of state.' },
        { level: 4, label: 'Skeleton', text: 'class Organism {\n    protected double initialSize;\n    protected double growthRate;\n    Organism(double s, double r) { ... }\n}\nclass Animal extends Organism {\n    private double eatingNeed;\n    Animal(double s, double r, double need) {\n        super(s, r);\n        eatingNeed = need;\n    }\n    void display() { ... }\n}' },
      ],
      answer: {
        code:
`class Organism {
    protected double initialSize;    // protected: the subclass can reach it
    protected double growthRate;

    public Organism(double size, double rate) {
        initialSize = size;
        growthRate = rate;
    }
}

class Animal extends Organism {
    private double eatingNeed;       // extra state, Animal only

    public Animal(double size, double rate, double need) {
        super(size, rate);           // initialise the inherited part FIRST
        eatingNeed = need;
    }

    public void display() {
        System.out.println("Size: " + initialSize
            + ", Growth rate: " + growthRate
            + ", Eating need: " + eatingNeed);
    }
}

// Tester
public class TestAnimal {
    public static void main(String[] args) {
        Animal a = new Animal(5.0, 0.2, 3.5);
        a.display();
    }
}`,
        explanation: 'Two inheritance mechanics in the smallest possible example. super(size, rate) must be the child constructor\'s first statement — it initialises the inherited fields through the parent\'s own constructor. And the parent fields are protected precisely so Animal.display() can read them: private would make them invisible to the subclass (the Chapter 9 access lesson). eatingNeed exists only on Animal — the "extra instance variable" the question asks for.',
      },
    },
    {
      id: 't9q3',
      title: 'Q3 — PaySystem → RegularPay, SpecialPay',
      statement: 'Define PaySystem with payrate per hour and number of hours, a method returning the total pay, and a display method. Derive RegularPay (a constructor, overriding nothing) and SpecialPay (overrides the total pay method to add a 30% commission).',
      hints: [
        { level: 1, label: 'Nudge', text: 'One base, two children with a **deliberate contrast**: RegularPay inherits the pay computation untouched; SpecialPay **overrides** it. Same skeleton, different lessons.' },
        { level: 2, label: 'Approach', text: 'Base: `protected double payRate; protected int hours;` constructor, `public double getTotalPay() { return payRate * hours; }` and display(). RegularPay: constructor calling super, NO methods. SpecialPay: constructor + `@Override public double getTotalPay() { return super.getTotalPay() * 1.3; }`' },
        { level: 3, label: 'Architecture', text: 'RegularPay is the proof that inheritance alone is code reuse — zero new methods, everything works. SpecialPay is the override lesson: same signature, new body, and the body reuses the parent logic via **super.getTotalPay()** rather than recomputing payRate × hours — the parent\'s formula stays the single source of truth. display() is written ONCE in the base and serves both children because it reads through getTotalPay() and its polymorphic dispatch.' },
        { level: 4, label: 'Skeleton', text: 'class PaySystem {\n    protected double payRate;\n    protected int hours;\n    public double getTotalPay() { return payRate * hours; }\n    public void display() { ... getTotalPay() ... }\n}\nclass RegularPay extends PaySystem {\n    public RegularPay(double rate, int hrs) { super(rate, hrs); }\n}\nclass SpecialPay extends PaySystem {\n    public SpecialPay(double rate, int hrs) { super(rate, hrs); }\n    @Override\n    public double getTotalPay() { return super.getTotalPay() * 1.3; }\n}' },
      ],
      answer: {
        code:
`class PaySystem {
    protected double payRate;
    protected int hours;

    public PaySystem(double payRate, int hours) {
        this.payRate = payRate;
        this.hours = hours;
    }

    public double getTotalPay() {
        return payRate * hours;
    }

    public void display() {
        System.out.printf("Total pay: %.2f%n", getTotalPay());
    }
}

// inherits EVERYTHING - constructor only
class RegularPay extends PaySystem {
    public RegularPay(double payRate, int hours) {
        super(payRate, hours);
    }
}

// overrides the pay computation
class SpecialPay extends PaySystem {
    public SpecialPay(double payRate, int hours) {
        super(payRate, hours);
    }

    @Override
    public double getTotalPay() {
        return super.getTotalPay() * 1.3;   // base pay + 30% commission
    }
}

// Tester
public class TestPay {
    public static void main(String[] args) {
        PaySystem regular = new RegularPay(20.0, 40);
        PaySystem special = new SpecialPay(20.0, 40);

        regular.display();      // Total pay: 800.00
        special.display();      // Total pay: 1040.00
    }
}`,
        explanation: 'The two children make the contrast explicit. RegularPay adds NOTHING — inheritance alone delivers a working class (pure code reuse). SpecialPay overrides getTotalPay with the same signature and a 30% body, and — the important craft — it calls super.getTotalPay() instead of repeating payRate * hours, so the base formula lives in exactly one place. The single display() serves both because it reads through getTotalPay(): late binding picks the child\'s version for SpecialPay. One Tester line per child, one screen, both lessons.',
      },
    },
    {
      id: 't9q4',
      title: 'Q4 — PurchaseSystem → SugarPurchase',
      statement: 'PurchaseSystem has product code, unit price, quantity and total price, with a computeTotal method (unit price × quantity) and a display method. SugarPurchase extends it with a sugar weight attribute and OVERRIDES computeTotal as unit price × quantity × sugar weight.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Standard hierarchy plus one **override**: the child redefines computeTotal with the same signature but a different formula (three factors instead of two).' },
        { level: 2, label: 'Approach', text: 'Base: fields + computeTotal() { total = unitPrice * quantity; } + display(). Child: `private double sugarWeight;` — constructor passes the base fields up with super and stores the weight — `@Override public void computeTotal() { total = unitPrice * quantity * sugarWeight; }`' },
        { level: 3, label: 'Architecture', text: 'The override keeps the SAME method name and parameters — only the body changes (the defining property of overriding vs overloading). @Override asks the compiler to verify it really is an override. Fields need protected (not private) so the child\'s formula can read them. Display stays inherited: the child only changes HOW the total is computed, not how it is shown.' },
        { level: 4, label: 'Skeleton', text: 'class PurchaseSystem {\n    protected String code; protected double unitPrice;\n    protected int quantity; protected double total;\n    public void computeTotal() { total = unitPrice * quantity; }\n    public void display() { ... }\n}\nclass SugarPurchase extends PurchaseSystem {\n    private double sugarWeight;\n    @Override\n    public void computeTotal() {\n        total = unitPrice * quantity * sugarWeight;\n    }\n}' },
      ],
      answer: {
        code:
`class PurchaseSystem {
    protected String productCode;
    protected double unitPrice;
    protected int quantity;
    protected double total;

    public PurchaseSystem(String code, double price, int qty) {
        productCode = code;
        unitPrice = price;
        quantity = qty;
    }

    public void computeTotal() {
        total = unitPrice * quantity;
    }

    public void display() {
        System.out.println(productCode + " total: "
            + String.format("%.2f", total));
    }
}

class SugarPurchase extends PurchaseSystem {
    private double sugarWeight;

    public SugarPurchase(String code, double price, int qty, double weight) {
        super(code, price, qty);
        sugarWeight = weight;
    }

    @Override                              // same signature, new body
    public void computeTotal() {
        total = unitPrice * quantity * sugarWeight;
    }
}

// Tester
public class TestPurchase {
    public static void main(String[] args) {
        PurchaseSystem p = new PurchaseSystem("P001", 2.50, 10);
        p.computeTotal();
        p.display();                       // 25.00

        SugarPurchase s = new SugarPurchase("S001", 2.50, 10, 1.5);
        s.computeTotal();                  // the OVERRIDE runs
        s.display();                       // 37.50
    }
}`,
        explanation: 'The hierarchy splits responsibility cleanly: PurchaseSystem owns the shared fields and the default two-factor formula; SugarPurchase adds one field and swaps the formula. The override has the exact same name and empty parameter list — @Override documents and compiler-checks that. Note s.computeTotal() runs the CHILD\'s formula even though computeTotal/display were declared in the parent — the essence of overriding. Base fields are protected so the child\'s body can read them.',
      },
    },
  ],
};

export const lab10 = {
  id: 'lab10',
  title: 'Lab 10 — Polymorphism',
  subtitle: 'Employee salary hierarchy (abstract), a substitution cipher with files.',
  questions: [
    {
      id: 'l10q1',
      title: 'Q1 — Employee Salary System (abstract base)',
      statement: 'Create an Employee Salary System displaying name, type and monthly salary. Permanent: category A 4000, B 3000, C 2000. Contract: 500 fixed + 50% commission on total sales. Temporary: 15 per hour. One abstract base class, three derived classes, a Tester.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The three categories compute pay **differently** from different data — that is an **abstract method** signature in the base, with each subclass supplying its own body. Polymorphism then dispatches.' },
        { level: 2, label: 'Approach', text: '`public abstract class Employee { protected String name; public abstract double getPay(); public void display() { ... name, getPay() ... } }` — Permanent(name, category) switches on A/B/C; Contract(name, sales) = 500 + 0.5×sales; Temporary(name, hours) = 15×hours. Store the class\'s type label with each subclass constructor.' },
        { level: 3, label: 'Architecture', text: 'The base declares the CONTRACT (getPay) and the shared behaviour (display). Each subclass implements getPay from its own extra state — category char, sales double, hours int. The display method calls `getPay()` on `this` — at run time, late binding selects the subclass\'s version, so ONE display method serves all three. The Tester stores them in an Employee[] array and loops — the clearest polymorphism demonstration.' },
        { level: 4, label: 'Skeleton', text: 'public abstract class Employee {\n    protected String name;\n    public Employee(String name) { this.name = name; }\n    public abstract double getPay();\n    public void display() {\n        System.out.printf("%s: %.2f%n", name, getPay());\n    }\n}\n// Permanent extends Employee — switch on category\n// Contract extends Employee — 500 + 0.5 * sales\n// Temporary extends Employee — 15 * hours' },
      ],
      answer: {
        code:
`public abstract class Employee {
    protected String name;

    public Employee(String name) {
        this.name = name;
    }

    public abstract double getPay();      // each subclass defines it

    public void display() {
        System.out.println(name + " earns "
            + String.format("%.2f", getPay()) + " per month");
    }
}

class Permanent extends Employee {
    private char category;

    public Permanent(String name, char category) {
        super(name);
        this.category = category;
    }

    @Override
    public double getPay() {
        switch (category) {
            case 'A': return 4000;
            case 'B': return 3000;
            default : return 2000;
        }
    }
}

class Contract extends Employee {
    private double totalSales;

    public Contract(String name, double totalSales) {
        super(name);
        this.totalSales = totalSales;
    }

    @Override
    public double getPay() {
        return 500 + 0.5 * totalSales;
    }
}

class Temporary extends Employee {
    private double hours;

    public Temporary(String name, double hours) {
        super(name);
        this.hours = hours;
    }

    @Override
    public double getPay() {
        return 15 * hours;
    }
}

// Tester
public class TestEmployee {
    public static void main(String[] args) {
        Employee[] staff = {
            new Permanent("Ali", 'A'),
            new Permanent("Fatimah", 'C'),
            new Contract("Chong", 8000),
            new Temporary("Dev", 120),
        };

        for (int i = 0; i < staff.length; i++) {
            staff[i].display();     // late binding picks each getPay
        }
    }
}`,
        explanation: 'The abstract base owns the contract and the shared display; the three subclasses each implement getPay from their own extra state (category, sales, hours). The polymorphism payoff is the Tester\'s loop: `staff[i].display()` calls getPay() on `this`, and late binding dispatches to the right formula for each element — one display method, three behaviours, exactly the lecture\'s remote-control analogy. Employee itself can never be instantiated (abstract), only completed by its children.',
      },
    },
    {
      id: 'l10q2',
      title: 'Q2 — SubstitutionCipher (interface + files)',
      statement: 'Create interface MessageEncoder with encode(plainText) → cipherText and decode(cipherText) → plainText. Implement SubstitutionCipher(inputFile, outputFile, shift): encode shifts letters by +shift, decode by −shift, reading input and writing output files.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The **interface** defines the two-method contract; the class implements both. The cipher arithmetic wraps within the alphabet: (c − \'a\' + shift) mod 26 + \'a\' for lowercase — and the file I/O reuses the Chapter 7 rituals.' },
        { level: 2, label: 'Approach', text: 'Interface: two method headings. Class: constructor stores the filenames and shift. encode: read all text, transform each character (leave non-letters alone), write to output. decode: same with −shift. The shift must keep results within \'a\'..\'z\' / \'A\'..\'Z\' — modulo 26 does that.' },
        { level: 3, label: 'Architecture', text: 'The character arithmetic is the heart: c − \'a\' maps a..z to 0..25, +shift and %26 rotates, +\'a\' maps back. Uppercase uses \'A\' the same way. Negative shifts (decode) need care in Java: (x % 26 + 26) % 26 normalises to positive. File handling: Scanner(FileInputStream) to read, PrintWriter(FileOutputStream) to write — both in try/catch. Implementing the interface forces BOTH methods to exist and be public — the contract\'s point.' },
        { level: 4, label: 'Skeleton', text: 'public interface MessageEncoder {\n    public String encode(String plainText);\n    public String decode(String cipherText);\n}\n// shifting one lowercase char:\nchar shifted = (char) ((c - \'a\' + shift + 26) % 26 + \'a\');' },
      ],
      answer: {
        code:
`import java.util.Scanner;
import java.io.FileInputStream;
import java.io.PrintWriter;
import java.io.FileOutputStream;
import java.io.IOException;

interface MessageEncoder {
    public String encode(String plainText);
    public String decode(String cipherText);
}

public class SubstitutionCipher implements MessageEncoder {
    private String inputFile;
    private String outputFile;
    private int shift;

    public SubstitutionCipher(String inputFile, String outputFile, int shift) {
        this.inputFile = inputFile;
        this.outputFile = outputFile;
        this.shift = shift;
    }

    // shift one character; non-letters pass through untouched
    private char shiftChar(char c, int amount) {
        if (c >= 'a' && c <= 'z') {
            return (char) ((c - 'a' + amount + 26) % 26 + 'a');
        }
        if (c >= 'A' && c <= 'Z') {
            return (char) ((c - 'A' + amount + 26) % 26 + 'A');
        }
        return c;
    }

    public String encode(String plainText) {
        String result = "";
        for (int i = 0; i < plainText.length(); i++) {
            result += shiftChar(plainText.charAt(i), shift);
        }
        return result;
    }

    public String decode(String cipherText) {
        String result = "";
        for (int i = 0; i < cipherText.length(); i++) {
            result += shiftChar(cipherText.charAt(i), -shift);
        }
        return result;
    }

    // read the input file, transform, write the output file
    public void process(boolean encoding) {
        try {
            Scanner in =
                new Scanner(new FileInputStream(inputFile));
            PrintWriter out =
                new PrintWriter(new FileOutputStream(outputFile));

            while (in.hasNextLine()) {
                String line = in.nextLine();
                out.println(encoding ? encode(line) : decode(line));
            }
            in.close();
            out.close();
        } catch (IOException e) {
            System.out.println("Error processing files");
        }
    }

    public static void main(String[] args) {
        SubstitutionCipher cipher =
            new SubstitutionCipher("input.txt", "output.txt", 3);
        cipher.process(true);    // encode: input.txt -> output.txt

        // decoding reads the cipher back:
        SubstitutionCipher decoder =
            new SubstitutionCipher("output.txt", "restored.txt", 3);
        decoder.process(false);  // decode
    }
}`,
        explanation: 'The interface pins the contract (encode/decode, both public) and SubstitutionCipher fulfils it. The arithmetic is one helper used in both directions: (c − \'a\' + amount + 26) % 26 + \'a\' rotates within the alphabet — the +26 before %26 keeps negative amounts (decode\'s −shift) from going negative, since Java\'s % keeps the dividend\'s sign. Uppercase mirrors with \'A\'; non-letters pass through. process() wires the Chapter 7 file rituals to whichever transformation the boolean selects, so one class does both file directions.',
      },
    },
    {
      id: 'l10q3',
      title: 'Q3 — ShuffleCipher (interface + files)',
      statement: 'Create class ShuffleCipher implementing MessageEncoder. Constructor takes inputFileName, outputFileName and N. encode shuffles the text N times — each shuffle splits the message in half and combines characters from each half alternately (plain "abcde" → cipher "acbde"). decode reverses the process. Read input from the file, write output to the file. Write a Tester.',
      hints: [
        { level: 1, label: 'Nudge', text: 'One shuffle = split in half, then **interleave** the halves (first of each, second of each, …). Encoding applies that N times. Decoding must UNDO N shuffles — how do you reverse an interleave?' },
        { level: 2, label: 'Approach', text: 'shuffle(s): `String a = s.substring(0, len/2), b = s.substring(len/2);` then take a[0], b[0], a[1], b[1]… (the shorter first half runs out first, its leftover tail just appends). encode: apply shuffle N times. Decode: N times apply the INVERSE — walk the string and deal characters alternately back into two halves (even positions → first half, odd → second), then concatenate.' },
        { level: 3, label: 'Architecture', text: 'The interleave is a dealing pattern: two index cursors walking halves a and b, appending whichever exists. For odd lengths, "abcde" halves are "abc" and "de" — the example interleaves a-b chars as a,d,b,e, then appends c: "adbec"... but the question\'s example says "acbde" — careful: the example treats the split as the more even "ab"+"cde" style, taking b[0] only after a[0],a[1]? Trace the example to pin YOUR convention: the safest reading is split at ceil: first half "abc", second "de", output a0 b0 a1 b1 a2 = "adbce". Since the question\'s sample output is "acbde", match it by splitting with the FIRST half SHORTER: "ab"+"cde" → a0 b0 a1 b1 b2 = "acbde". State the convention you implement. The inverse walk deals even-index chars to one pile, odd-index to the other, then joins pile1+pile2. File handling reuses the Q2 process() shell.' },
        { level: 4, label: 'Skeleton', text: 'private String shuffle(String s) {\n    String a = s.substring(0, (s.length() + 1) / 2);  // first half (shorter or equal)\n    String b = s.substring((s.length() + 1) / 2);\n    String out = "";\n    int i = 0, j = 0;\n    while (i < a.length() || j < b.length()) {\n        if (i < a.length()) out += a.charAt(i++);\n        if (j < b.length()) out += b.charAt(j++);\n    }\n    return out;\n}\n// encode: apply shuffle N times; decode: apply unshuffle N times' },
      ],
      answer: {
        code:
`import java.util.Scanner;
import java.io.FileInputStream;
import java.io.PrintWriter;
import java.io.FileOutputStream;
import java.io.IOException;

interface MessageEncoder {
    public String encode(String plainText);
    public String decode(String cipherText);
}

public class ShuffleCipher implements MessageEncoder {
    private String inputFile;
    private String outputFile;
    private int n;

    public ShuffleCipher(String inputFile, String outputFile, int n) {
        this.inputFile = inputFile;
        this.outputFile = outputFile;
        this.n = n;
    }

    // one shuffle: split (first half shorter), interleave
    private String shuffle(String s) {
        int half = s.length() / 2;              // "abcde" -> "ab" + "cde"
        String a = s.substring(0, half);
        String b = s.substring(half);

        String out = "";
        int i = 0;
        int j = 0;
        while (i < a.length() || j < b.length()) {
            if (i < a.length()) out += a.charAt(i++);
            if (j < b.length()) out += b.charAt(j++);
        }
        return out;
    }

    // one unshuffle: deal alternately back into the two halves
    // (2 * half characters in pairs), then any leftover tail
    // belonged to the longer second half
    private String unshuffle(String s) {
        int half = s.length() / 2;
        String a = "";
        String b = "";
        for (int k = 0; k < 2 * half; k++) {
            if (k % 2 == 0) {
                a += s.charAt(k);
            } else {
                b += s.charAt(k);
            }
        }
        b += s.substring(2 * half);             // odd-length tail -> b
        return a + b;
    }

    public String encode(String plainText) {
        String result = plainText;
        for (int time = 0; time < n; time++) {
            result = shuffle(result);
        }
        return result;
    }

    public String decode(String cipherText) {
        String result = cipherText;
        for (int time = 0; time < n; time++) {
            result = unshuffle(result);
        }
        return result;
    }

    public void process(boolean encoding) {
        try {
            Scanner in =
                new Scanner(new FileInputStream(inputFile));
            PrintWriter out =
                new PrintWriter(new FileOutputStream(outputFile));

            while (in.hasNextLine()) {
                String line = in.nextLine();
                out.println(encoding ? encode(line) : decode(line));
            }
            in.close();
            out.close();
        } catch (IOException e) {
            System.out.println("Error processing files");
        }
    }

    public static void main(String[] args) {
        // trace the example: "abcde" -> halves "ab" + "cde"
        // interleave: a0 c0 a1 c1 c2 = "acbde"
        ShuffleCipher cipher =
            new ShuffleCipher("input.txt", "output.txt", 2);
        cipher.process(true);    // encode

        ShuffleCipher decoder =
            new ShuffleCipher("output.txt", "restored.txt", 2);
        decoder.process(false);  // decode -> original text back
    }
}`,
        explanation: 'The shuffle is a dealing loop: two cursors walk the halves, appending from each while characters remain — with the first half shorter (split at (len+1)/2), "abcde" becomes "ab"+"cde" and interleaving yields exactly the question\'s sample "acbde". The unshuffle inverts it by POSITION: every even-index character of the interleaved string came from the first half, every odd-index from the second — two piles dealt by k % 2, then concatenated in the original order. Applying shuffle N times encodes; applying unshuffle N times (the operations invert one another one-for-one) restores the plaintext. The file shell is the same read-transform-write pipeline as the substitution cipher.',
      },
    },
    {
      id: 'l10q4',
      title: 'Q4 — Searchable interface: Appointment',
      statement: 'Create an interface Searchable with a single method search(dateStartTime, dateEndTime) returning true if the date and time is available. Create an Appointment class with day, month, year, start hour and end hour, a method saving the appointment to a text file, and the search method checking availability before adding a new appointment. Write a Tester.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The interface demands one predicate: does this appointment\'s time slot fall inside the queried range? Availability = **no stored appointment overlaps** the wanted slot — which means searching the saved file.' },
        { level: 2, label: 'Approach', text: 'Appointment fields: day, month, year, startHour, endHour. `search(startTime, endTime)` — interpret the parameters as the queried hours on this appointment\'s date: return true when the appointment is FREE in that window, i.e. its own [start, end) does not overlap [startTime, endTime). Overlap test: `startHour < endTime && startTime < endHour`. save() writes the fields to a text file (one line, comma- or space-separated). The "check before adding" flow: create the candidate, search, only save if true.' },
        { level: 3, label: 'Architecture', text: 'Two design decisions to make explicit. (1) The interface\'s method signature is minimal — the object carries its own date, and the parameters narrow the time window. (2) "Available" means the slot does NOT conflict: the classic interval-overlap test NOT(start < end2 AND start2 < end) is a one-liner, and reading it as "my start is before your end AND your start is before my end = we overlap" makes it memorisable. The save-and-check flow composes: search the existing appointments (the Tester can hold them in an array and/or the file) before saving the new one. Overlap: appointment A [10,12) vs query [11,13): 10 < 13 && 11 < 12 → overlap → NOT available.' },
        { level: 4, label: 'Skeleton', text: 'interface Searchable {\n    public boolean search(int dateStartTime, int dateEndTime);\n}\nclass Appointment implements Searchable {\n    private int day, month, year, startHour, endHour;\n\n    public boolean search(int queryStart, int queryEnd) {\n        // free when the query does NOT overlap [startHour, endHour)\n        return !(startHour < queryEnd && queryStart < endHour);\n    }\n    public void save(String fileName) {\n        // PrintWriter: day,month,year,startHour,endHour\n    }\n}' },
      ],
      answer: {
        code:
`import java.util.Scanner;
import java.io.PrintWriter;
import java.io.FileOutputStream;
import java.io.IOException;

interface Searchable {
    public boolean search(int dateStartTime, int dateEndTime);
}

class Appointment implements Searchable {
    private int day;
    private int month;
    private int year;
    private int startHour;
    private int endHour;

    public Appointment(int day, int month, int year,
                       int startHour, int endHour) {
        this.day = day;
        this.month = month;
        this.year = year;
        this.startHour = startHour;
        this.endHour = endHour;
    }

    // true when this appointment is FREE during the queried window:
    // free means the query does NOT overlap [startHour, endHour)
    @Override
    public boolean search(int queryStart, int queryEnd) {
        boolean overlaps = startHour < queryEnd && queryStart < endHour;
        return !overlaps;
    }

    public void save(String fileName) {
        try {
            PrintWriter out =
                new PrintWriter(new FileOutputStream(fileName, true));
            out.println(day + "," + month + "," + year + ","
                + startHour + "," + endHour);
            out.close();
        } catch (IOException e) {
            System.out.println("Problem saving appointment");
        }
    }

    public String toString() {
        return day + "/" + month + "/" + year
            + " [" + startHour + "-" + endHour + "]";
    }
}

// Tester - check availability BEFORE adding
public class TestAppointment {
    public static void main(String[] args) {
        Appointment existing = new Appointment(29, 12, 2026, 10, 12);
        existing.save("appointments.txt");
        // existing: 10:00 - 12:00

        // candidate A: 11 - 13  OVERLAPS -> not available
        Appointment candidateA = new Appointment(29, 12, 2026, 11, 13);
        if (existing.search(11, 13)) {
            candidateA.save("appointments.txt");
            System.out.println("A saved: " + candidateA);
        } else {
            System.out.println("A conflicts with "
                + existing + " - not added");
        }

        // candidate B: 13 - 15  free
        Appointment candidateB = new Appointment(29, 12, 2026, 13, 15);
        if (existing.search(13, 15)) {
            candidateB.save("appointments.txt");
            System.out.println("B saved: " + candidateB);
        }
    }
}`,
        explanation: 'The heart is the interval-overlap test: two windows [s1,e1) and [s2,e2) overlap exactly when s1 < e2 AND s2 < e1 — the candidate 11–13 vs the stored 10–12 gives 10 < 13 && 11 < 12 → overlap → search returns false → not added. The 13–15 candidate misses (10 < 15 true, but 13 < 12 false) → free → saved. save() appends comma-separated fields so the file accumulates the schedule, and the check-before-save flow in the Tester IS the "search availability before adding" requirement. The interface itself is the Chapter 10 idea: Appointment answers to the Searchable type whatever its date fields hold.',
      },
    },
  ],
};

export const lab9 = {
  id: 'lab9',
  title: 'Lab 9 — Inheritance',
  subtitle: 'The Shape hierarchy (Rectangle, Square, Circle) with a common display.',
  questions: [
    {
      id: 'l9q1',
      title: 'Q1 — Shape → Rectangle, Square, Circle',
      statement: 'Define Shape with a name, perimeter and area, accessors/mutators for both, and a display method (two decimal places). Derive Rectangle (two side lengths, input method, compute perimeter/area), Square (one side, same), and Circle (diameter, same). Write a Tester.',
      hints: [
        { level: 1, label: 'Nudge', text: 'One base class holds what EVERY shape shares (name, perimeter, area + display); each subclass adds its own **dimensions** and its own **compute** method. The display is written ONCE in the base.' },
        { level: 2, label: 'Approach', text: 'Shape: `protected String name; protected double perimeter, area;` + get/set pairs + `display()` with %.2f. Rectangle: sides length/width — input() reads them — compute(): perimeter = 2(l+w), area = l×w. Square: side s — 4s, s². Circle: diameter d — perimeter = πd, area = π(d/2)². Each subclass constructor sets the name and calls super.' },
        { level: 3, label: 'Architecture', text: 'The shared display in the base reads the protected fields the subclasses fill — that is inheritance replacing duplication: three compute methods, ONE display. Mutators on Shape let the subclasses (or testers) update perimeter/area after computing. Math.PI supplies π. The Tester instantiates one of each and calls input → compute → display — the same three-step protocol per shape.' },
        { level: 4, label: 'Skeleton', text: 'class Shape {\n    protected String name;\n    protected double perimeter, area;\n    // accessors, mutators, display() with %.2f\n}\nclass Rectangle extends Shape {\n    private double length, width;\n    public Rectangle() { name = "Rectangle"; }\n    public void input() { ... }\n    public void compute() {\n        perimeter = 2 * (length + width);\n        area = length * width;\n    }\n}' },
      ],
      answer: {
        code:
`import java.util.Scanner;

class Shape {
    protected String name;
    protected double perimeter;
    protected double area;

    public Shape(String name) {
        this.name = name;
    }

    public double getPerimeter() { return perimeter; }
    public void setPerimeter(double p) { perimeter = p; }

    public double getArea() { return area; }
    public void setArea(double a) { area = a; }

    public void display() {
        System.out.println(name + " - perimeter: "
            + String.format("%.2f", perimeter)
            + ", area: " + String.format("%.2f", area));
    }
}

class Rectangle extends Shape {
    private double length;
    private double width;

    public Rectangle() {
        super("Rectangle");
    }

    public void input(Scanner in) {
        System.out.print("Enter length and width: ");
        length = in.nextDouble();
        width = in.nextDouble();
    }

    public void compute() {
        perimeter = 2 * (length + width);
        area = length * width;
    }
}

class Square extends Shape {
    private double side;

    public Square() {
        super("Square");
    }

    public void input(Scanner in) {
        System.out.print("Enter side: ");
        side = in.nextDouble();
    }

    public void compute() {
        perimeter = 4 * side;
        area = side * side;
    }
}

class Circle extends Shape {
    private double diameter;

    public Circle() {
        super("Circle");
    }

    public void input(Scanner in) {
        System.out.print("Enter diameter: ");
        diameter = in.nextDouble();
    }

    public void compute() {
        perimeter = Math.PI * diameter;
        area = Math.PI * (diameter / 2) * (diameter / 2);
    }
}

// Tester
public class TestShape {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);

        Rectangle r = new Rectangle();
        Square s = new Square();
        Circle c = new Circle();

        r.input(in);
        r.compute();
        r.display();

        s.input(in);
        s.compute();
        s.display();

        c.input(in);
        c.compute();
        c.display();
    }
}`,
        explanation: 'The base class absorbs everything the shapes share — name, perimeter, area, the accessor/mutator pairs, and crucially the ONE display method that serves all three shapes (protected fields let the subclasses fill them). Each subclass adds only what distinguishes it: its dimensions, its input reader, and its compute formula (2(l+w) & l·w; 4s & s²; πd & π(d/2)²). super("…") in each constructor gives the shared display its label. Three classes, one display, zero duplicated printing code — the point of the hierarchy.',
      },
    },
    {
      id: 'l9q2',
      title: 'Q2 — PersonProfile → Student with course.txt',
      statement: 'Define PersonProfile (name, gender, date of birth, constructor, display method). Derive Student with course name, course code, semester, session, mark and a file name — the course data is read from a text file named course.txt. Provide getGrade (≥85 A, ≥75 A−, ≥70 B+, ≥65 B, ≥60 B−, ≥55 C+, ≥50 C, ≥45 D, ≥35 E, <35 F). The Student displays the profile plus course details and grade. Write a Tester.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Inheritance meets file input: the parent owns the **person** fields and display; the child adds the **course** fields, reads them from course.txt in its constructor, and extends the display. getGrade is an else-if ladder over the mark thresholds.' },
        { level: 2, label: 'Approach', text: 'PersonProfile: protected name/gender/dob, constructor, display(). Student constructor takes profile data + fileName: calls super(...), then opens the file and reads courseName, courseCode, semester, session, mark. getGrade: the 10-rung ladder, HIGH threshold first. display(): super.display() then the course line + grade.' },
        { level: 3, label: 'Architecture', text: 'The file read belongs in the CONSTRUCTOR — the question says "all the information is retrieved from the text file", so a Student is born fully loaded. Calling super.display() from the child\'s display reuses the parent\'s printing instead of duplicating it — the inheritance way to compose output. The grade ladder is the Chapter 3 pattern: test ≥ 85 before ≥ 75 etc., default F at the bottom. Scanner + FileNotFoundException is the Chapter 7 reading ritual, now wrapped in a class.' },
        { level: 4, label: 'Skeleton', text: 'class Student extends PersonProfile {\n    private String courseName, courseCode, session;\n    private int semester, mark;\n\n    public Student(String name, char gender, String dob, String fileName) {\n        super(name, gender, dob);\n        // Scanner(new FileInputStream(fileName)) -> read the five fields\n    }\n    public char getGrade() {\n        if (mark >= 85) return \'A\';\n        else if (mark >= 75) return \'A\';   // minus shown in display\n        ...\n    }\n    public void display() {\n        super.display();\n        System.out.println(courseCode + " " + courseName + " grade " + getGrade());\n    }\n}' },
      ],
      answer: {
        code:
`import java.util.Scanner;
import java.io.FileInputStream;
import java.io.FileNotFoundException;

class PersonProfile {
    protected String name;
    protected char gender;
    protected String dob;

    public PersonProfile(String name, char gender, String dob) {
        this.name = name;
        this.gender = gender;
        this.dob = dob;
    }

    public void display() {
        System.out.println("Name: " + name
            + " (" + gender + "), DOB: " + dob);
    }
}

class Student extends PersonProfile {
    private String courseName;
    private String courseCode;
    private int semester;
    private String session;
    private int mark;

    public Student(String name, char gender, String dob, String fileName) {
        super(name, gender, dob);

        try {
            Scanner in =
                new Scanner(new FileInputStream(fileName));
            courseName = in.next();
            courseCode = in.next();
            semester = in.nextInt();
            session = in.next();
            mark = in.nextInt();
            in.close();
        } catch (FileNotFoundException e) {
            System.out.println("File was not found: " + fileName);
        }
    }

    public String getGrade() {
        if (mark >= 85) return "A";
        else if (mark >= 75) return "A-";
        else if (mark >= 70) return "B+";
        else if (mark >= 65) return "B";
        else if (mark >= 60) return "B-";
        else if (mark >= 55) return "C+";
        else if (mark >= 50) return "C";
        else if (mark >= 45) return "D";
        else if (mark >= 35) return "E";
        else return "F";
    }

    @Override
    public void display() {
        super.display();        // reuse the parent's printing
        System.out.println(courseCode + " " + courseName
            + ", semester " + semester + " " + session
            + ", mark " + mark + " -> grade " + getGrade());
    }
}

// Tester
public class TestStudent {
    public static void main(String[] args) {
        Student s = new Student("Ali", 'M', "2000-05-12", "course.txt");
        s.display();
    }
}`,
        explanation: 'Three layers compose: PersonProfile contributes the identity half of the display via super.display() (the inheritance way to extend output); the Student constructor loads the course half from course.txt — the Chapter 7 read wrapped in a constructor, so the object is complete at birth; and getGrade is the ten-rung else-if ladder tested from the top down, with F as the fall-through. course.txt is expected as whitespace-separated fields (one record or several read in turn, depending on the file\'s format).',
      },
    },
    {
      id: 'l9q3',
      title: 'Q3 — PersonProfile → Lecturer with credit hours',
      statement: 'Derive a class Lecturer from PersonProfile with a list of course name, course code, semester, session, credit hour and number of students registered — read from lecturer.txt. Compute the updated credit hour: ≥150 students × 3; 100–149 × 2; 50–99 × 1.5; otherwise × 1. The Lecturer displays the profile and the course details with the updated credit hour. Write a Tester.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Same skeleton as the Student question one page back — profile from the parent, course data from a file in the constructor — with a different computation: a **four-rung multiplier ladder** on the student count.' },
        { level: 2, label: 'Approach', text: 'Lecturer constructor: super(name, gender, dob) then read courseName, courseCode, semester, session, creditHour, studentCount from lecturer.txt. `computeCredit()`: if (students >= 150) credit × 3; else if (>= 100) × 2; else if (>= 50) × 1.5; else × 1 — store as **double** (1.5 is fractional). display(): super.display() + the course line with the updated hours.' },
        { level: 3, label: 'Architecture', text: 'The multiplier ladder is tested from the top down, exactly like the grade ladder — reaching `>= 100` already proves students < 150. The credit hour must be a double because the 50–99 tier multiplies by 1.5. display() reuses super.display() for the profile half, and the file read in the constructor follows the same Scanner-in-constructor pattern as Student — the repetition across the two classes is itself the inheritance lesson (only the subclass-specific part differs).' },
        { level: 4, label: 'Skeleton', text: 'class Lecturer extends PersonProfile {\n    private String courseName, courseCode, session;\n    private int semester, creditHour, studentCount;\n\n    public Lecturer(String name, char gender, String dob, String fileName) {\n        super(name, gender, dob);\n        // read the six fields from fileName\n    }\n    public double computeCredit() {\n        if (studentCount >= 150) return creditHour * 3;\n        else if (studentCount >= 100) return creditHour * 2;\n        else if (studentCount >= 50) return creditHour * 1.5;\n        else return creditHour;\n    }\n}' },
      ],
      answer: {
        code:
`import java.util.Scanner;
import java.io.FileInputStream;
import java.io.FileNotFoundException;

class Lecturer extends PersonProfile {
    private String courseName;
    private String courseCode;
    private int semester;
    private String session;
    private int creditHour;
    private int studentCount;

    public Lecturer(String name, char gender, String dob, String fileName) {
        super(name, gender, dob);

        try {
            Scanner in =
                new Scanner(new FileInputStream(fileName));
            courseName = in.next();
            courseCode = in.next();
            semester = in.nextInt();
            session = in.next();
            creditHour = in.nextInt();
            studentCount = in.nextInt();
            in.close();
        } catch (FileNotFoundException e) {
            System.out.println("File was not found: " + fileName);
        }
    }

    public double computeCredit() {
        if (studentCount >= 150) {
            return creditHour * 3;
        } else if (studentCount >= 100) {
            return creditHour * 2;
        } else if (studentCount >= 50) {
            return creditHour * 1.5;
        }
        return creditHour;
    }

    @Override
    public void display() {
        super.display();
        System.out.println(courseCode + " " + courseName
            + ", semester " + semester + " " + session
            + ", " + studentCount + " students, credit hour: "
            + String.format("%.1f", computeCredit()));
    }
}

// Tester
public class TestLecturer {
    public static void main(String[] args) {
        Lecturer l =
            new Lecturer("Dr Unaizah", 'F', "1985-03-08", "lecturer.txt");
        l.display();
    }
}`,
        explanation: 'The structure is deliberately the Student pattern with the computation swapped: constructor loads the six fields from lecturer.txt (so the object is complete at birth), the multiplier ladder runs top-down (reaching >= 100 proves < 150 — no upper bounds needed), and computeCredit returns a double because the 50–99 tier produces fractional hours. super.display() supplies the profile half of the output. Comparing this class with Student is the real lesson: two subclasses, shared skeleton, only the specialisation differing.',
      },
    },
    {
      id: 'l9q4',
      title: 'Q4 — Two dice games as derived classes',
      statement: 'Create two dice games. Game 1: each player rolls TWO dice per turn; if both dice are equal, they roll again; first to 100+ wins. Game 2: each player rolls ONE die; a 6 grants another roll, but a second consecutive 6 scores nothing; reaching exactly 100 or less-with-next-turn counts, going OVER 100 voids the last score and the player must roll again next turn. Write a Tester.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Both games share a shell — turn-taking, a score, a win condition — but their **turn logic** differs. That screams base class + two subclasses, each overriding how ONE turn works.' },
        { level: 2, label: 'Approach', text: 'Base Game: name, score, a `takeTurn()` contract, and the shared match loop in the Tester. Game1.takeTurn(): roll two dice, add the sum, `while (die1 == die2)` roll again (adding each time). Game2.takeTurn(): roll; if 6, roll again — if that is also 6, score NOTHING for the turn; add otherwise. The over-100 rule: if score + turn > 100, the turn\'s points are forfeited.' },
        { level: 3, label: 'Architecture', text: 'The base holds the invariant (two players, scores, whose turn); each subclass defines one method — the overridden takeTurn() — because that is the ONLY part that differs. This is the abstract-method idea before Chapter 10 names it: shared shell, specialised turn. Game 2\'s "void if over 100" needs the check to happen per-turn with the CURRENT score known — takeTurn can consult the object\'s own score field. The Tester runs the identical match loop for both games — polymorphism through plain overriding.' },
        { level: 4, label: 'Skeleton', text: 'class DiceGame {\n    protected String name;\n    protected int score;\n    public int getScore() { return score; }\n    public void takeTurn() { }              // overridden per game\n}\nclass PairGame extends DiceGame {\n    public void takeTurn() {\n        int d1 = r.nextInt(6) + 1, d2 = r.nextInt(6) + 1;\n        score += d1 + d2;\n        while (d1 == d2) { d1 = ...; d2 = ...; score += d1 + d2; }\n    }\n}\nclass ExactGame extends DiceGame {\n    public void takeTurn() {  // 6 grants reroll; double-6 voids; over-100 forfeits\n    }\n}' },
      ],
      answer: {
        code:
`import java.util.Random;

class DiceGame {
    protected String name;
    protected int score;
    protected Random r = new Random();

    public DiceGame(String name) {
        this.name = name;
        score = 0;
    }

    public String getName() { return name; }
    public int getScore() { return score; }

    // each game defines one turn differently
    public void takeTurn() { }

    protected int roll() {
        return r.nextInt(6) + 1;
    }
}

// Game 1: two dice; doubles grant another full roll
class PairGame extends DiceGame {
    public PairGame(String name) {
        super(name);
    }

    @Override
    public void takeTurn() {
        int d1 = roll();
        int d2 = roll();
        score += d1 + d2;
        System.out.println(name + " rolls " + d1 + " " + d2
            + " (" + score + ")");
        while (d1 == d2) {              // doubles -> roll again
            d1 = roll();
            d2 = roll();
            score += d1 + d2;
            System.out.println(name + " DOUBLES: " + d1 + " " + d2
                + " (" + score + ")");
        }
    }
}

// Game 2: one die; 6 rerolls, double-6 voids the turn,
// exceeding 100 forfeits the turn's points
class ExactGame extends DiceGame {
    public ExactGame(String name) {
        super(name);
    }

    @Override
    public void takeTurn() {
        int points = 0;
        int first = roll();
        points += first;
        System.out.println(name + " rolls " + first);

        if (first == 6) {
            int second = roll();        // the bonus roll
            System.out.println(name + " bonus roll: " + second);
            if (second == 6) {
                points = 0;             // double 6 - nothing this turn
                System.out.println(name + " double six - turn voided");
            } else {
                points += second;
            }
        }

        if (score + points > 100) {
            System.out.println(name + " would exceed 100 - forfeits "
                + points);
            return;                     // score unchanged, roll again next turn
        }
        score += points;
    }
}

// Tester - the SAME match loop for both games
public class TestDiceGames {
    public static void main(String[] args) {
        System.out.println("--- Game 1: pairs, doubles reroll ---");
        playMatch(new PairGame("Ali"), new PairGame("Chong"));

        System.out.println("--- Game 2: exact 100, double-6 voids ---");
        playMatch(new ExactGame("Ali"), new ExactGame("Chong"));
    }

    public static void playMatch(DiceGame a, DiceGame b) {
        boolean turnA = true;
        while (a.getScore() < 100 && b.getScore() < 100) {
            DiceGame current = turnA ? a : b;
            current.takeTurn();         // late binding per game
            turnA = !turnA;
        }
        DiceGame winner = a.getScore() >= 100 ? a : b;
        System.out.println(winner.getName() + " wins with "
            + winner.getScore());
    }
}`,
        explanation: 'The design is the inheritance lesson: the match loop, scores and turn-taking live ONCE in the base + Tester; each subclass overrides only takeTurn() — the single behaviour that differs. PairGame chains full two-dice rolls while doubles keep coming; ExactGame encodes both quirks — a double-6 zeroes the turn\'s points, and the score+points > 100 check forfeits the turn rather than overshooting. playMatch runs UNCHANGED for both games because current.takeTurn() dispatches to the right rules — overriding doing polymorphism\'s job a chapter early.',
      },
    },
  ],
};

export const tutorial10 = {
  id: 'tutorial10',
  title: 'Tutorial 10 — Polymorphism',
  subtitle: 'Abstract discount policies, an interest interface, and Comparable Persons.',
  questions: [
    {
      id: 't10q1',
      title: 'Q1 — DiscountPolicy hierarchy',
      statement: 'Create abstract class DiscountPolicy with abstract computeDiscount(count, itemCost). BulkDiscount(minimum, rate) applies the rate above the minimum, else no discount. OtherDiscount uses: 1–2 items 0%, 3–5 10%, 6–8 20%, >8 30%. CombineDiscount(two policies) returns the MAXIMUM of the two. Write a Tester.',
      hints: [
        { level: 1, label: 'Nudge', text: 'One abstract heading; three concrete implementations — the third takes **DiscountPolicy itself as parameters** (the objects ARE the interface, polymorphism dispatches).' },
        { level: 2, label: 'Approach', text: 'BulkDiscount: `return count > minimum ? rate * count * itemCost : 0;` — OtherDiscount: an if-else ladder on count ranges — CombineDiscount: two DiscountPolicy fields; computeDiscount returns `Math.max(a.computeDiscount(count, cost), b.computeDiscount(count, cost))`.' },
        { level: 3, label: 'Architecture', text: 'The power move is CombineDiscount\'s parameters: since BulkDiscount and OtherDiscount ARE DiscountPolicy (via inheritance), the combiner can receive any mix — including another CombineDiscount. Each computeDiscount call inside it dispatches by late binding to the real object\'s version. Math.max picks the better deal. The abstract base can never be instantiated; only completed policies can.' },
        { level: 4, label: 'Skeleton', text: 'public abstract class DiscountPolicy {\n    public abstract double computeDiscount(int count, double itemCost);\n}\npublic class CombineDiscount extends DiscountPolicy {\n    private DiscountPolicy a, b;\n    public double computeDiscount(int count, double itemCost) {\n        return Math.max(a.computeDiscount(count, itemCost),\n                        b.computeDiscount(count, itemCost));\n    }\n}' },
      ],
      answer: {
        code:
`public abstract class DiscountPolicy {
    public abstract double computeDiscount(int count, double itemCost);
}

class BulkDiscount extends DiscountPolicy {
    private int minimum;
    private double rate;

    public BulkDiscount(int minimum, double rate) {
        this.minimum = minimum;
        this.rate = rate;
    }

    @Override
    public double computeDiscount(int count, double itemCost) {
        if (count > minimum) {
            return rate * count * itemCost;
        }
        return 0;                       // below the minimum: nothing
    }
}

class OtherDiscount extends DiscountPolicy {
    public OtherDiscount() { }

    @Override
    public double computeDiscount(int count, double itemCost) {
        double rate;
        if (count <= 2)       rate = 0;
        else if (count <= 5)  rate = 0.10;
        else if (count <= 8)  rate = 0.20;
        else                  rate = 0.30;
        return rate * count * itemCost;
    }
}

class CombineDiscount extends DiscountPolicy {
    private DiscountPolicy a;
    private DiscountPolicy b;

    public CombineDiscount(DiscountPolicy a, DiscountPolicy b) {
        this.a = a;
        this.b = b;
    }

    @Override
    public double computeDiscount(int count, double itemCost) {
        return Math.max(
            a.computeDiscount(count, itemCost),   // late binding
            b.computeDiscount(count, itemCost));
    }
}

// Tester
public class TestDiscount {
    public static void main(String[] args) {
        DiscountPolicy bulk = new BulkDiscount(5, 0.15);
        DiscountPolicy other = new OtherDiscount();
        DiscountPolicy combo = new CombineDiscount(bulk, other);

        System.out.println("Bulk, 10 items: "
            + bulk.computeDiscount(10, 20.0));     // 30.0
        System.out.println("Other, 10 items: "
            + other.computeDiscount(10, 20.0));   // 60.0
        System.out.println("Best of both: "
            + combo.computeDiscount(10, 20.0));   // 60.0
    }
}`,
        explanation: 'The abstract class is a contract with three different fulfilments. BulkDiscount thresholds a flat rate; OtherDiscount ladders the tier table; CombineDiscount receives two DiscountPolicy references — ANY policies, because they all descend from the abstract base — and each inner computeDiscount call dispatches by late binding to the actual object\'s version. Math.max then awards the customer the better deal. The Tester stores all three in DiscountPolicy variables: the combiner itself is a policy, so combos of combos are legal.',
      },
    },
    {
      id: 't10q2',
      title: 'Q2 — Interest interface: SavingAccount, FixedAccount',
      statement: 'Create an interface Interest with a single method computeInterest returning the monthly interest based on the account balance. Create SavingAccount implementing it (balance field, 0.5% per year) and FixedAccount implementing it (balance field, 3% per year). Write a Tester.',
      hints: [
        { level: 1, label: 'Nudge', text: 'The interface is one method heading. Each class adds a **balance** and implements the formula — remember the rates are quoted **per year** but the method returns **monthly** interest: divide by 12.' },
        { level: 2, label: 'Approach', text: '`public interface Interest { public double computeInterest(); }` — SavingAccount: `return balance * 0.005 / 12;` — FixedAccount: `return balance * 0.03 / 12;` — constructors set the balance. Tester: declare both as `Interest` variables and call the same method name — polymorphism through an interface.' },
        { level: 3, label: 'Architecture', text: 'The interface is the purest contract: no fields, no bodies, just the promise. Two unrelated classes implement it — no inheritance between them, yet both answer to the type `Interest`, which is the interface\'s core power (grouping unlike classes by behaviour). The /12 division converts the quoted annual rate to the monthly interest the heading demands — the classic units trap. The Tester holding them as Interest references shows the dispatch: one call site, two formulas.' },
        { level: 4, label: 'Skeleton', text: 'public interface Interest {\n    public double computeInterest();\n}\nclass SavingAccount implements Interest {\n    private double balance;\n    public double computeInterest() { return balance * 0.005 / 12; }\n}\nclass FixedAccount implements Interest {\n    private double balance;\n    public double computeInterest() { return balance * 0.03 / 12; }\n}' },
      ],
      answer: {
        code:
`public interface Interest {
    public double computeInterest();   // monthly interest on the balance
}

class SavingAccount implements Interest {
    private double balance;

    public SavingAccount(double balance) {
        this.balance = balance;
    }

    @Override
    public double computeInterest() {
        return balance * 0.005 / 12;   // 0.5% per year -> monthly
    }
}

class FixedAccount implements Interest {
    private double balance;

    public FixedAccount(double balance) {
        this.balance = balance;
    }

    @Override
    public double computeInterest() {
        return balance * 0.03 / 12;    // 3% per year -> monthly
    }
}

// Tester
public class TestInterest {
    public static void main(String[] args) {
        Interest saving = new SavingAccount(1000.0);
        Interest fixed = new FixedAccount(1000.0);

        System.out.printf("Saving monthly interest: %.2f%n",
            saving.computeInterest());      // 0.42
        System.out.printf("Fixed monthly interest: %.2f%n",
            fixed.computeInterest());       // 2.50
    }
}`,
        explanation: 'The interface groups two classes with NO family relationship — SavingAccount and FixedAccount share nothing except the promise to answer computeInterest. Both formulas divide by 12 because the rates are annual but the method returns monthly interest (0.5% on 1000 → 5.00/year → 0.42/month; 3% → 30.00/year → 2.50/month). Declaring the Tester variables as Interest is the point: the call site is identical, late binding picks each class\'s body.',
      },
    },
    {
      id: 't10q3',
      title: 'Q3 — Person implements Comparable',
      statement: 'Create a class Person implementing the Comparable interface: instance variable name, constructor, accessor, display method. Create an array of Persons, sort ascending, and test.',
      hints: [
        { level: 1, label: 'Nudge', text: 'Comparable has ONE method: `public int compareTo(Object other)` — negative/zero/positive for before/equal/after. Sorting an array of Persons then reuses the bubble sort with compareTo replacing >.' },
        { level: 2, label: 'Approach', text: 'class Person implements Comparable — compareTo casts the parameter to Person and returns `name.compareTo(p.name)` (String already implements the contract). Sort: bubble sort where the swap condition becomes `list[j].compareTo(list[j+1]) > 0`.' },
        { level: 3, label: 'Architecture', text: 'Delegation: String.compareTo already encodes lexicographic ordering, so Person.compareTo forwards to it — the sign convention (−/0/+) passes straight through. The bubble sort changes ONE line from the int version: the comparison is now an object method call whose sign decides the swap. Ascending order falls out of "swap when the left one compares AFTER the right one".' },
        { level: 4, label: 'Skeleton', text: 'class Person implements Comparable {\n    private String name;\n    public int compareTo(Object other) {\n        Person p = (Person) other;\n        return name.compareTo(p.name);\n    }\n}\n// bubble sort:\nif (list[j].compareTo(list[j+1]) > 0) { swap }' },
      ],
      answer: {
        code:
`class Person implements Comparable {
    private String name;

    public Person(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }

    public int compareTo(Object other) {
        Person p = (Person) other;          // the parameter arrives as Object
        return name.compareTo(p.name);      // delegate to String's rule
    }

    public void display() {
        System.out.println("Name: " + name);
    }
}

// Tester
public class TestPerson {
    public static void main(String[] args) {
        Person[] list = {
            new Person("Zara"),
            new Person("ali"),
            new Person("Bob"),
        };

        // bubble sort by compareTo - swap when left > right
        for (int pass = 1; pass < list.length; pass++) {
            for (int j = 0; j < list.length - 1; j++) {
                if (list[j].compareTo(list[j + 1]) > 0) {
                    Person hold = list[j];
                    list[j] = list[j + 1];
                    list[j + 1] = hold;
                }
            }
        }

        for (int i = 0; i < list.length; i++) {
            list[i].display();
        }
    }
}`,
        explanation: 'Implementing Comparable is a one-method contract: compareTo returns negative/zero/positive, and Person just delegates to String.compareTo (which already follows the same convention). The array sort is the Chapter 5 bubble sort with a single changed line — the comparison `list[j].compareTo(list[j+1]) > 0` replaces `>`. Note the cast inside compareTo: the interface signature says Object, so the Person-specific field is reachable only after casting. Uppercase sorts before lowercase (UTF-16 values), so "Bob" precedes "ali" — exactly the ordering lesson from Chapter 3.',
      },
    },
  ],
};
