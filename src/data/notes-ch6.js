// Study notes — Chapter 6: Java Methods, week 6
export const week6 = {
  id: 'week6',
  week: 6,
  title: 'Java Methods',
  subtitle: 'Modularize programs: define methods, pass parameters, understand call-by-value vs reference types, and use static methods.',
  chapters: [
    {
      id: 'ch6',
      title: 'Java Methods',
      topics: [
        // ---------- defining methods ----------
        {
          id: 'ch6-defining',
          title: 'Defining & Calling Methods',
          goal: 'Write a method with the right header, return the right type, and call it with matching arguments.',
          blocks: [
            { t: 'p', text: 'Java\'s modules are **methods** and classes. Methods let a program be broken into named, reusable pieces.' },
            { t: 'code', caption: 'The method header', code:
`accessSpecifier returnType methodName(parameterType parameterName, ...) {
    // method body
}

// example
public double area(double radius) {
    return 3.14159 * radius * radius;
}` },
            { t: 'table', head: ['Part', 'Role'], rows: [
              ['`accessSpecifier`', 'usually `public` for methods'],
              ['`returnType`', 'the type of value returned — primitive or object; `void` if nothing'],
              ['`methodName`', 'the name called by other code'],
              ['parameters', 'inputs, each with a type and a name — may be none'],
            ]},
            { t: 'callout', kind: 'key', title: 'return ends the method', text: 'A `return` statement **always ends** the method invocation immediately. A method that returns a value must have at least one reachable return; a `void` method can end with a bare `return;` (or just run to the end of its body).' },
            { t: 'h', text: 'Calling a method' },
            { t: 'p', text: 'A **method call** names the method and supplies arguments **matching the parameters in sequence and type**. When the call completes, control returns to the caller — with a result, or empty for void.' },
            { t: 'code', caption: 'Local variables are private to each call', code:
`public void demo() {
    int count = 0;    // LOCAL: born at call, dies at return
}` },
            { t: 'callout', kind: 'tip', title: 'Same name, different box', text: 'Two methods can each declare a variable called `count` — they are **different variables** in different memory locations. A variable declared inside a method is called a **local variable**.' },
            { t: 'h', text: 'Precondition & postcondition comments' },
            { t: 'p', text: 'Each method carries two special comments: the **precondition** — what is assumed true when the method is called — and the **postcondition** — the effect of the call and the value returned.' },
            { t: 'quiz', quizId: 'quiz-ch6-defining', title: 'Pop Quiz — Defining Methods', questions: [
              { type: 'mcq', prompt: 'What does `void` mean in a method header?',
                options: ['The method takes no parameters', 'The method returns nothing', 'The method is private', 'The method cannot be called'],
                answer: 1, explain: 'void is the return type meaning "no value returned" — control simply passes back to the caller at the end.' },
              { type: 'output', prompt: 'What does this print?',
                code: 'public int mystery() {\n    return 5;\n    // System.out.println("hello"); unreachable\n}\n// in main: System.out.println(mystery());',
                options: ['hello then 5', '5', 'compile error', 'nothing'],
                answer: 1, explain: 'return ends the invocation immediately — any code after an unconditional return is unreachable (the compiler even flags it).' },
              { type: 'mcq', prompt: 'Two methods each declare `int count`. What happens?',
                options: [
                  'Compile error — duplicate name',
                  'They are separate local variables in different memory locations',
                  'They share one variable',
                  'The second shadows the first globally',
                ],
                answer: 1, explain: 'Local variables live inside their own method invocation. Same name, different boxes — this is why recursion works at all.' },
              { type: 'error', prompt: 'Spot the error:',
                code: 'public int square(int n) {\n    int result = n * n;\n}',
                options: [
                  'The method promises int but has no return statement — compile error',
                  'result should be public',
                  'int parameters are not allowed',
                  'Nothing is wrong',
                ],
                answer: 0, explain: 'A non-void method must return a value on every path — add `return result;`.' },
              { type: 'mcq', prompt: 'What is a precondition of a method?',
                options: [
                  'The value the method returns',
                  'What is assumed to be true when the method is called',
                  'The method\'s access specifier',
                  'A required import',
                ],
                answer: 1, explain: 'Precondition = assumptions on entry; postcondition = the effect of the call and returned value. The lecture presents them as the two standard method comments.' },
            ]},
          ],
        },
        // ---------- parameter passing ----------
        {
          id: 'ch6-params',
          title: 'Call-by-Value & Reference Types',
          goal: 'Predict exactly what a method can and cannot change about its arguments.',
          blocks: [
            { t: 'callout', kind: 'key', title: 'Java is call-by-value', text: 'Every argument is **copied** into the parameter. Changes to the copy inside the method have **no effect** on the caller\'s variable.' },
            { t: 'code', caption: 'Primitive argument — unchanged', code:
`public void tryChange(int x) {
    x = 99;        // changes the COPY only
}
// caller:
int n = 5;
tryChange(n);      // n is STILL 5` },
            { t: 'h', text: 'But objects and arrays are reference types' },
            { t: 'p', text: 'Java never manipulates objects/arrays directly — variables hold **references** (memory addresses). The copied value IS the address, so the method reaches the same object.' },
            { t: 'code', caption: 'Array argument — changes stick', code:
`public void fill(int[] a) {
    a[0] = 99;     // writes through to the REAL array
}
// caller:
int[] data = {1, 2, 3};
fill(data);
// data is now {99, 2, 3}` },
            { t: 'callout', kind: 'warning', title: 'What still does not change', text: 'Reassigning the parameter itself (`a = new int[10];`) only changes the local copy of the reference. Only **writes through** the reference — `a[0] = …` or mutating instance variables — affect the caller\'s data.' },
            { t: 'h', text: 'The constant null' },
            { t: 'p', text: 'A class-type variable can hold **null** — "no real object". Calling a method on null throws a NullPointerException at runtime.' },
            { t: 'quiz', quizId: 'quiz-ch6-params', title: 'Pop Quiz — Parameter Passing', questions: [
              { type: 'output', prompt: 'What does this print?',
                code: 'static void f(int x) { x = 99; }\npublic static void main(String[] a) {\n    int n = 5;\n    f(n);\n    System.out.println(n);\n}',
                options: ['99', '5', 'compile error', '0'],
                answer: 1, explain: 'Call-by-value: f received a copy of 5, changed the copy to 99, and threw it away. n in main is untouched.' },
              { type: 'output', prompt: 'What does this print?',
                code: 'static void fill(int[] a) { a[0] = 99; }\npublic static void main(String[] args) {\n    int[] d = {1, 2, 3};\n    fill(d);\n    System.out.println(d[0]);\n}',
                options: ['1', '99', 'compile error', 'null'],
                answer: 1, explain: 'The array reference is copied, but the copy points at the SAME array. Writing a[0] = 99 modifies the real data, which main sees.' },
              { type: 'output', prompt: 'What does this print?',
                code: 'static void reassign(int[] a) { a = new int[10]; a[0] = 99; }\npublic static void main(String[] args) {\n    int[] d = {1, 2, 3};\n    reassign(d);\n    System.out.println(d[0]);\n}',
                options: ['1', '99', 'compile error', '0'],
                answer: 0, explain: 'Reassigning the parameter only rebinds the local copy of the reference — the caller\'s d still points at the original array, so d[0] is still 1.' },
              { type: 'mcq', prompt: 'Which statement about Java parameter passing is TRUE?',
                options: [
                  'Java passes primitives by reference',
                  'Java is call-by-value for everything — but for objects/arrays the copied value is a reference',
                  'Java copies arrays element by element',
                  'Java passes objects by reference',
                ],
                answer: 1, explain: 'Everything is call-by-value. The subtlety: for reference types the copied value is an address, so the method can mutate the shared object — but not rebind the caller\'s variable.' },
              { type: 'mcq', prompt: 'A class-type variable holding `null` means…',
                options: ['It equals 0', 'It refers to no object', 'It was never declared', 'It is out of memory'],
                answer: 1, explain: 'null indicates the variable has no real value — no object. Invoking a method on it throws NullPointerException.' },
            ]},
          ],
        },
        // ---------- static ----------
        {
          id: 'ch6-static',
          title: 'Static Methods',
          goal: 'Understand methods that need no calling object — including why main is static.',
          blocks: [
            { t: 'p', text: 'A **static method** does not require a calling object. It is defined inside the class definition and invoked through the class itself.' },
            { t: 'code', caption: 'Defining and calling static methods', code:
`public static returnType methodName(parameterType parameter, ...) { ... }

// same class: just the name
double r = area(2.0);

// different class: className.methodName
double r = MyMath.area(2.0);` },
            { t: 'callout', kind: 'key', title: 'Why main is static', text: '`public static void main(String[] args)` — the program must **start** before any object exists. A static main can run with no calling object; its parameter is an array of String (command-line arguments).' },
            { t: 'callout', kind: 'warning', title: 'Static cannot touch instance variables', text: 'A static method has no `this` — no current object — so it cannot access instance variables. It CAN access static variables, which belong to the class itself.' },
            { t: 'quiz', quizId: 'quiz-ch6-static', title: 'Pop Quiz — Static Methods', questions: [
              { type: 'mcq', prompt: 'What distinguishes a static method?',
                options: [
                  'It returns nothing',
                  'It does not require a calling object',
                  'It runs faster',
                  'It can only be called once',
                ],
                answer: 1, explain: 'Static methods belong to the class, not to any object — invoked by name (same class) or ClassName.method (other classes).' },
              { type: 'mcq', prompt: 'Why must `main` be static?',
                options: [
                  'So it returns quickly',
                  'So the program can start before any object is created',
                  'So it can use instance variables',
                  'Convention only',
                ],
                answer: 1, explain: 'The JVM launches main without constructing any object — impossible unless main needs no calling object.' },
              { type: 'error', prompt: 'Spot the problem:',
                code: 'public class Demo {\n    private int count = 0;\n\n    public static void bump() {\n        count++;\n    }\n}',
                options: [
                  'count is private',
                  'A static method cannot access an instance variable',
                  'bump needs a return type — it has none',
                  'Nothing is wrong',
                ],
                answer: 1, explain: 'Static context has no `this` and no object, so instance variable count is unreachable from bump(). Make bump non-static, or count static.' },
              { type: 'truefalse', prompt: 'To call a public static method of another class, the form is `ClassName.methodName(...)`.',
                options: ['True', 'False'],
                answer: 0, explain: 'Cross-class static calls are prefixed with the class name; within the same class the bare method name suffices.' },
            ]},
          ],
        },
      ],
    },
  ],
};
