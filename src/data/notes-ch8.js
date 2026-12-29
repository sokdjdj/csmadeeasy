// Study notes — Chapter 8: Class, week 8
export const week8 = {
  id: 'week8',
  week: 8,
  title: 'Classes & Objects',
  subtitle: 'Object-oriented programming: define classes with constructors, instance variables and methods; enforce encapsulation, overload methods, and use wrapper classes.',
  chapters: [
    {
      id: 'ch8',
      title: 'Class',
      topics: [
        // ---------- classes & constructors ----------
        {
          id: 'ch8-classes',
          title: 'Classes, Objects & Constructors',
          goal: 'Define a class, create objects from it, and initialize them with constructors — including the copy constructor.',
          blocks: [
            { t: 'p', text: 'Java is an **object-oriented programming** language: a program is viewed as objects that interact by means of actions. An **object** bundles related **state** (data) and **behavior** (methods). Objects of the same kind belong to the same **class** — a class is the prototype objects are created from.' },
            { t: 'code', caption: 'A class = instance variables + constructors + methods', code:
`public class className {
    // instance variables
    // constructors
    // methods
}

// creating an object in a tester program:
className obj = new className();
person p = new person();` },
            { t: 'h', text: 'Constructors — special methods that initialize' },
            { t: 'code', caption: 'No-argument and parameterized constructors', code:
`public person() {                 // no-argument constructor
    name = null;
    age = 0;
    gender = '\\0';
}

public person(String n, int a, char g) {   // with parameters
    name = n;
    age = a;
    gender = g;
}

person p = new person();
person q = new person("John", 30, 'M');` },
            { t: 'list', items: [
              'A constructor **must have the same name as the class**',
              'It has **no return type** — not even void',
              'A constructor without parameters is a **no-argument constructor**',
              'If a class defines no constructor at all, Java **automatically creates** a no-argument constructor',
            ]},
            { t: 'h', text: 'The copy constructor' },
            { t: 'code', caption: 'One parameter of the class\'s own type', code:
`public person(person p) {          // copy constructor
    if (p == null)
        System.exit(0);
    name = p.getName();
    age = p.getAge();
    gender = p.getGender();
}

person copy = new person(q);       // an independent twin of q` },
            { t: 'callout', kind: 'key', title: 'Separate, independent object', text: 'A copy constructor creates a **new** object whose instance variables are exact copies of the argument\'s — change the copy, the original is unaffected.' },
            { t: 'quiz', quizId: 'quiz-ch8-classes', title: 'Pop Quiz — Classes & Constructors', questions: [
              { type: 'mcq', prompt: 'What must a constructor\'s name be?',
                options: ['Any valid identifier', 'The same as the class', 'main', 'The same as the file'],
                answer: 1, explain: 'Constructor and class share a name — that is how Java recognises it as a constructor (plus having no return type).' },
              { type: 'mcq', prompt: 'What happens if a class defines no constructor?',
                options: [
                  'Objects cannot be created',
                  'Java automatically provides a no-argument constructor',
                  'Compile error',
                  'Every field becomes static',
                ],
                answer: 1, explain: 'The compiler generates a default no-argument constructor — but only when you define none yourself.' },
              { type: 'mcq', prompt: 'What is a copy constructor?',
                options: [
                  'A constructor that copies the class file',
                  'A constructor with one parameter of the class\'s own type, producing an independent duplicate',
                  'A constructor called twice',
                  'Any constructor with parameters',
                ],
                answer: 1, explain: 'It takes an object of the same class and builds a separate, independent object with identical instance-variable values.' },
              { type: 'error', prompt: 'Spot the problem:',
                code: 'public class person {\n    public void person(String n) {\n        name = n;\n    }\n}',
                options: [
                  'The constructor has a return type (void) — it is a regular method, not a constructor',
                  'person should be capitalised',
                  'String parameters are not allowed',
                  'Nothing is wrong',
                ],
                answer: 0, explain: 'Constructors have NO return type. With `void` this compiles — but as a method named person, so `new person("Ali")` would fail to find a matching constructor.' },
              { type: 'output', prompt: 'What does this print?',
                code: 'person a = new person("Ali", 30, \'M\');\nperson b = new person(a);\nb.setName("Abu");\nSystem.out.println(a.getName());',
                options: ['Abu', 'Ali', 'null', 'compile error'],
                answer: 1, explain: 'The copy constructor made an INDEPENDENT copy — renaming b leaves a\'s name as "Ali". That independence is the copy constructor\'s whole purpose.' },
            ]},
          ],
        },
        // ---------- instance vars, static, this ----------
        {
          id: 'ch8-variables',
          title: 'Instance vs Static Variables, this & Encapsulation',
          goal: 'Set visibility correctly, use this to disambiguate, share data with static variables, and understand encapsulation.',
          blocks: [
            { t: 'h', text: 'Access specifiers' },
            { t: 'table', head: ['Specifier', 'Who can access it'], rows: [
              ['`private`', 'only methods of the **same class** — the choice for instance variables'],
              ['`protected`', 'same class, **subclasses**, and classes in the **same package**'],
              ['`public`', 'no restrictions — anywhere'],
              ['(none — package access)', 'any class in the same package only'],
            ]},
            { t: 'callout', kind: 'key', title: 'The course convention', text: 'Instance variables are **always `private`**; methods are usually **`public`**. Private data + public accessor/mutator methods = **encapsulation**.' },
            { t: 'h', text: 'this — the calling object' },
            { t: 'code', caption: 'this disambiguates parameter from field', code:
`public void setName(String name) {
    this.name = name;    // this.name = the FIELD, name = the PARAMETER
}` },
            { t: 'p', text: '`this` refers to the current object — the one whose method or constructor is running. It is essential when a parameter shares the field\'s name.' },
            { t: 'h', text: 'Static variables — one copy for the whole class' },
            { t: 'code', caption: 'Class-level data', code:
`private static int counter;                  // one shared counter
private static final int MAX = 100;          // a static constant` },
            { t: 'callout', kind: 'key', title: 'One copy vs one per object', text: 'Each object gets its **own** instance variables. A **static** variable belongs to the class — exactly **one copy** shared by all objects, which lets objects communicate (e.g. counting how many were created).' },
            { t: 'p', text: 'A static method can access static variables but **cannot access instance variables** (no current object — no `this`).' },
            { t: 'h', text: 'Encapsulation' },
            { t: 'p', text: '**Encapsulation** = data and actions combined into a single unit — a class — presented through a simple interface. It groups software into units that are easy to use, and defining the **API** lets any implementation be swapped behind it.' },
            { t: 'quiz', quizId: 'quiz-ch8-variables', title: 'Pop Quiz — Variables, this & Encapsulation', questions: [
              { type: 'mcq', prompt: 'What access specifier should instance variables have?',
                options: ['public', 'protected', 'private', 'package'],
                answer: 2, explain: 'The course rule: instance variables are always private, exposed only through public accessor/mutator methods — encapsulation.' },
              { type: 'mcq', prompt: 'How many copies of a static variable exist?',
                options: ['One per object', 'One for the entire class, shared by all objects', 'None', 'One per method'],
                answer: 1, explain: 'Static = belongs to the class itself — a single copy. Instance variables are the per-object ones.' },
              { type: 'output', prompt: 'What does this print?',
                code: 'private int age;\npublic void setAge(int age) {\n    age = age;\n}\n// p.setAge(30); then:\nSystem.out.println(p.getAge());',
                options: ['30', '0', 'null', 'compile error'],
                answer: 1, explain: 'Without `this.`, `age = age` assigns the parameter to itself — the field never changes, so it keeps its default 0. This is the classic this-bug.' },
              { type: 'mcq', prompt: '`protected` access allows which classes in?',
                options: [
                  'Only the same class',
                  'Same class, subclasses, and classes in the same package',
                  'Everyone',
                  'Only subclasses',
                ],
                answer: 1, explain: 'protected = same class + subclasses + same package. Strictly wider than private, narrower than public.' },
              { type: 'truefalse', prompt: 'A static method can read any instance variable of the class.',
                options: ['True', 'False'],
                answer: 1, explain: 'Static methods run without a current object, so instance variables (which need an object) are unreachable — static variables only.' },
            ]},
          ],
        },
        // ---------- methods, overloading, wrappers ----------
        {
          id: 'ch8-methods',
          title: 'Accessors, Mutators, equals, toString, Overloading & Wrappers',
          goal: 'Complete the class toolkit: get/set methods, equals and toString, method overloading, and wrapper classes.',
          blocks: [
            { t: 'h', text: 'Accessors and mutators' },
            { t: 'code', caption: 'get and set', code:
`// accessor — GETS the value of an instance variable
public String getName() {
    return name;
}

// mutator — SETS or modifies an instance variable
public void setName(String n) {
    name = n;
}` },
            { t: 'code', caption: 'Calling them on an object', code:
`person p = new person();
p.setName("Alvin");
System.out.println("The name is " + p.getName());` },
            { t: 'h', text: 'equals and toString — the standard pair' },
            { t: 'code', caption: 'Every class usually defines both', code:
`public boolean equals(person p) {
    if (name.equals(p.getName()))
        return true;
    else
        return false;
}

public String toString() {
    return "Name is " + this.name;
}` },
            { t: 'p', text: '`equals` compares the calling object to another and returns true when equal; `toString` returns a String representation of the object\'s data.' },
            { t: 'h', text: 'Method overloading — one name, many signatures' },
            { t: 'code', caption: 'Same name, different parameter lists', code:
`public void setValue(String n) { name = n; }

public void setValue(String n, int a) { name = n; age = a; }

public void setValue(String n, int a, char g) {
    name = n; age = a; gender = g;
}` },
            { t: 'callout', kind: 'key', title: 'Signature rules', text: 'Overloads must differ in the **number of parameters** or in **types at some position** — the name stays the same. Java picks the matching signature at compile time. It does **not** support operator overloading.' },
            { t: 'h', text: 'Wrapper classes — objects for primitives' },
            { t: 'p', text: 'Every primitive type has a **wrapper class** (Integer, Double, Character, Boolean…) holding constants and static utility methods.' },
            { t: 'code', caption: 'Creating and using wrappers', code:
`Integer num = new Integer(100);
Integer num1 = 50;                 // autoboxing
Double price = 10.59;
Character grade = 'C';

Integer.MAX_VALUE                  // largest int value
Integer.MIN_VALUE                  // smallest

Integer.parseInt("123")            // String -> int
Double.parseDouble("3.5")          // String -> double
Integer.toString(42)               // int -> String

Character.toUpperCase('a')         // 'A'
Character.isDigit('7')             // true
Character.isLetter('x')            // true
Character.isWhitespace(' ')        // true` },
            { t: 'quiz', quizId: 'quiz-ch8-methods', title: 'Pop Quiz — Class Methods & Wrappers', questions: [
              { type: 'mcq', prompt: 'What distinguishes an accessor from a mutator?',
                options: [
                  'Accessors are static, mutators are not',
                  'Accessors get instance-variable values; mutators set/modify them',
                  'Accessors return void',
                  'Nothing — they are synonyms',
                ],
                answer: 1, explain: 'getName() is an accessor (returns the value); setName(…) is a mutator (changes it). Together they form the public interface to private data.' },
              { type: 'mcq', prompt: 'Which method returns a String representation of an object\'s data?',
                options: ['`equals`', '`toString`', '`getClass`', '`clone`'],
                answer: 1, explain: 'toString describes the object as text — the class definition usually includes it alongside equals.' },
              { type: 'mcq', prompt: 'Which pair of methods can legally overload each other?',
                options: [
                  '`void f(int a)` and `int f(int b)`',
                  '`void f(int a)` and `void f(int a, double b)`',
                  '`void f(int a)` and `void g(int a)`',
                  '`void f(String s)` and `int f(String t)`',
                ],
                answer: 1, explain: 'Overloading needs different parameter lists — count or types. Options with identical parameter types differ only in return type, which is NOT part of the signature and cannot overload.' },
              { type: 'mcq', prompt: 'Which call converts the String "123" into an int?',
                options: ['`Integer.parseInt("123")`', '`"123".toInt()`', '`Integer.valueOf("123")` only', '`(int) "123"`'],
                answer: 0, explain: 'Integer.parseInt is the lecture\'s String→int converter; Double.parseDouble is the double version; Integer.toString goes the other way.' },
              { type: 'truefalse', prompt: 'Java supports method overloading and operator overloading.',
                options: ['True', 'False'],
                answer: 1, explain: 'Method overloading: yes. Operator overloading: explicitly NOT supported in Java — programmers cannot redefine +, == etc.' },
              { type: 'output', prompt: 'What does this print?',
                code: "System.out.println(Character.isDigit('x'));",
                options: ['true', 'false', 'compile error', 'x'],
                answer: 1, explain: '\'x\' is a letter, not a digit — isDigit returns false. (isLetter(\'x\') would be true.)' },
            ]},
          ],
        },
      ],
    },
  ],
};
