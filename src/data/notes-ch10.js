// Study notes — Chapter 10: Polymorphism, week 10
export const week10 = {
  id: 'week10',
  week: 10,
  title: 'Polymorphism',
  subtitle: 'One method name, many behaviours: late binding, upcasting and downcasting, clone, abstract classes, interfaces and inner classes.',
  chapters: [
    {
      id: 'ch10',
      title: 'Polymorphism',
      topics: [
        // ---------- polymorphism basics ----------
        {
          id: 'ch10-binding',
          title: 'Polymorphism & Dynamic Binding',
          goal: 'Understand how Java decides which overridden method runs — and why the remote-control analogy fits.',
          blocks: [
            { t: 'callout', kind: 'key', title: 'The lecture\'s analogy', text: 'One remote control, one "on" button: on the **TV** it starts the movie, on the **air-conditioner** it starts cooling, on the **radio** it plays music. Same button — each device behaves differently. That is polymorphism.' },
            { t: 'code', caption: 'One call site, three behaviours', code:
`class Animal {
    void makeSound() { System.out.println("Some sound..."); }
}
class Dog extends Animal {
    @Override void makeSound() { System.out.println("Woof!"); }
}
class Cat extends Animal {
    @Override void makeSound() { System.out.println("Meow!"); }
}
class Cow extends Animal {
    @Override void makeSound() { System.out.println("Moo!"); }
}

Animal a1 = new Dog();
Animal a2 = new Cat();
Animal a3 = new Cow();
a1.makeSound();   // Woof!
a2.makeSound();   // Meow!
a3.makeSound();   // Moo!` },
            { t: 'p', text: '**Polymorphism** is the ability to associate many meanings to one method name using **late binding** (also called dynamic binding).' },
            { t: 'table', head: ['Term', 'Meaning'], rows: [
              ['**Binding**', 'associating a method definition with a method invocation'],
              ['**Early binding**', 'the association is made **when the code is compiled**'],
              ['**Late / dynamic binding**', 'the association is made **at run time, when the method is invoked**'],
            ]},
            { t: 'callout', kind: 'warning', title: 'No late binding for these', text: 'Java uses **early binding** for `private` methods, methods with the `final` modifier, and `static` methods. Polymorphism only applies to ordinary overridden instance methods.' },
            { t: 'quiz', quizId: 'quiz-ch10-binding', title: 'Pop Quiz — Polymorphism & Binding', questions: [
              { type: 'output', prompt: 'What does this print?',
                code: 'Animal a = new Cat();\na.makeSound();\n// class Cat extends Animal, overrides makeSound -> "Meow!"',
                options: ['Some sound...', 'Meow!', 'compile error', 'both lines'],
                answer: 1, explain: 'The variable type is Animal, but the OBJECT is a Cat — late binding picks Cat\'s overridden makeSound at run time.' },
              { type: 'mcq', prompt: 'What is late (dynamic) binding?',
                options: [
                  'Linking a method call to its definition at compile time',
                  'Linking a method call to its definition at run time, when the method is invoked',
                  'Loading classes from packages',
                  'Casting between types',
                ],
                answer: 1, explain: 'Late binding defers the choice of which definition runs until invocation — the mechanism behind polymorphism.' },
              { type: 'mcq', prompt: 'Which methods do NOT use late binding in Java?',
                options: ['public methods', 'private, final and static methods', 'overridden methods', 'constructors only'],
                answer: 1, explain: 'private, final and static methods bind early (at compile time) — no polymorphism for them.' },
              { type: 'truefalse', prompt: 'Polymorphism means one method name can have many meanings depending on the object\'s actual class.',
                options: ['True', 'False'],
                answer: 0, explain: 'That is the definition — "many forms" — realised through overriding plus late binding.' },
            ]},
          ],
        },
        // ---------- casting & clone ----------
        {
          id: 'ch10-casting',
          title: 'Upcasting, Downcasting & clone',
          goal: 'Move objects up and down the type hierarchy safely, and copy objects with clone.',
          blocks: [
            { t: 'h', text: 'Upcasting — child assigned to parent variable' },
            { t: 'code', caption: 'Always safe', code:
`BaseClass a = new BaseClass();
DerivedClass b = new DerivedClass();
a = b;          // upcasting — a Dog IS an Animal` },
            { t: 'p', text: 'Assigning a derived-class object to a base-class variable is **upcasting**. It is safe because the derived object has everything the base type promises.' },
            { t: 'h', text: 'Downcasting — parent assigned to child variable' },
            { t: 'code', caption: 'Test with instanceof first', code:
`DerivedClass obj = new DerivedClass();
if (obj1 instanceof DerivedClass) {
    obj = (DerivedClass) obj1;    // legitimate downcast
}` },
            { t: 'callout', kind: 'warning', title: 'Why the test matters', text: 'A base-class reference may hold ANY descendant — casting it to the wrong child fails at run time. `instanceof` verifies the object really is (or descends from) the target class before the cast.' },
            { t: 'h', text: 'clone — copying an object' },
            { t: 'code', caption: 'Every object inherits clone from Object', code:
`public ClassName clone() {
    return new ClassName(this);   // via the copy constructor
}

public Sale doCopy(Sale a) {
    Sale b;
    b = a.clone();
    return b;
}` },
            { t: 'p', text: 'The `clone` method returns a **copy of the calling object** — commonly implemented through the copy constructor.' },
            { t: 'quiz', quizId: 'quiz-ch10-casting', title: 'Pop Quiz — Casting & clone', questions: [
              { type: 'mcq', prompt: '`Animal a = new Dog();` — what is this called?',
                options: ['Downcasting', 'Upcasting', 'Binding', 'Boxing'],
                answer: 1, explain: 'Assigning a derived (child) object to a base (parent) variable is upcasting — always safe, since a Dog is an Animal.' },
              { type: 'mcq', prompt: 'Why test with instanceof before a downcast?',
                options: [
                  'It speeds up the cast',
                  'A base reference may hold any descendant — the cast fails at run time if the object is not really the target type',
                  'It is required syntax',
                  'instanceof performs the cast',
                ],
                answer: 1, explain: 'The variable\'s type does not guarantee the object\'s actual class. instanceof confirms it first, avoiding a run-time ClassCastException.' },
              { type: 'output', prompt: 'What does this print?',
                code: 'Animal a = new Cat();\nif (a instanceof Dog)\n    System.out.println("Dog!");\nelse\n    System.out.println("Not a dog");',
                options: ['Dog!', 'Not a dog', 'compile error', 'runtime error'],
                answer: 1, explain: 'The object is a Cat — instanceof Dog is false, so the else branch runs. (The code compiles because both are Animals.)' },
              { type: 'mcq', prompt: 'What does a properly implemented clone method return?',
                options: ['The same object', 'A copy of the calling object', 'null', 'The class name'],
                answer: 1, explain: 'clone produces a copy — the lecture implements it via the copy constructor: return new ClassName(this).' },
            ]},
          ],
        },
        // ---------- abstract ----------
        {
          id: 'ch10-abstract',
          title: 'Abstract Classes',
          goal: 'Define classes that can never be instantiated — placeholders that force descendants to complete the design.',
          blocks: [
            { t: 'callout', kind: 'key', title: 'The lecture\'s analogy', text: 'Can you draw a "geometric shape" without saying which one? No — but you can draw a circle, a triangle, a square. **"Geometric shape" is the abstract class**; the concrete shapes are its children.' },
            { t: 'code', caption: 'Abstract class with an abstract method', code:
`public abstract class Employee {
    public abstract double getPay();   // no body — semicolon!
    // ... possibly regular methods too
}

Employee a = new Employee();   // ERROR: cannot instantiate` },
            { t: 'list', items: [
              'An **abstract class** has some methods **without complete definitions**; a class with no abstract methods is a **concrete class**',
              'An **abstract method** is a placeholder — a heading with **no method body** — to be fully defined in a descendant class',
              'Objects **cannot be created** with an abstract class constructor',
              'An abstract method **cannot be private** (children must be able to override it)',
            ]},
            { t: 'quiz', quizId: 'quiz-ch10-abstract', title: 'Pop Quiz — Abstract Classes', questions: [
              { type: 'mcq', prompt: 'What is a concrete class?',
                options: [
                  'A class with no methods',
                  'A class with no abstract methods — it can be instantiated',
                  'Any public class',
                  'A final class',
                ],
                answer: 1, explain: 'Concrete = fully defined = objects allowed. Abstract classes carry at least one incomplete (abstract) method and cannot be instantiated.' },
              { type: 'error', prompt: 'Why does this fail?',
                code: 'public abstract class Employee {\n    public abstract double getPay();\n}\n// in main:\nEmployee a = new Employee();',
                options: [
                  'getPay has no body',
                  'Abstract classes cannot be instantiated — use a concrete subclass',
                  'Employee must be an interface',
                  'double cannot be abstract',
                ],
                answer: 1, explain: 'new Employee() is illegal precisely because the class is incomplete — only a descendant that implements getPay() can be instantiated.' },
              { type: 'mcq', prompt: 'What does an abstract method consist of?',
                options: [
                  'A full method body',
                  'Only a heading — name, parameters, return type, no body',
                  'A constructor',
                  'A constant',
                ],
                answer: 1, explain: 'The abstract method is a placeholder heading ending in a semicolon; descendants supply the body.' },
              { type: 'truefalse', prompt: 'An abstract method may be declared private.',
                options: ['True', 'False'],
                answer: 1, explain: 'Abstract methods cannot be private — children must be able to see and override them to complete the definition.' },
            ]},
          ],
        },
        // ---------- interfaces ----------
        {
          id: 'ch10-interface',
          title: 'Interfaces & Comparable',
          goal: 'Define contracts that classes implement — multiple inheritance of type — and use the Comparable interface.',
          blocks: [
            { t: 'callout', kind: 'key', title: 'The lecture\'s analogy', text: 'A **driver\'s licence**: anyone with one must know start, stop, drive. It doesn\'t matter HOW they do it — what matters is that they can. An **interface is a contract**: "you must implement these methods" — the how is up to each class.' },
            { t: 'code', caption: 'Interface definition and implementation', code:
`public interface interfaceName {
    public static final int MAX = 100;                  // constants allowed
    public returnType methodName(parameterType p);      // headings only
}

public class className implements interfaceName, ... {
    // MUST define every method in the interface — and make them public
}` },
            { t: 'list', items: [
              'An interface **specifies a set of methods** any implementing class must have — method headings, no definitions',
              'It has **no instance variables**; it may contain **defined constants** (`public static final`), which implementing classes automatically get',
              'A class can implement **any number of interfaces** (but extend only **one** base class)',
              'Implementing methods must all be **public**',
            ]},
            { t: 'h', text: 'The Comparable interface' },
            { t: 'code', caption: 'One method: compareTo', code:
`public int compareTo(Object other);

// returns NEGATIVE if the calling object comes BEFORE the parameter object
//         POSITIVE if it comes AFTER
//         ZERO     if the two are equal` },
            { t: 'callout', kind: 'tip', title: 'Same sign logic as String.compareTo', text: 'Chapter 3\'s `s1.compareTo(s2)` is exactly this contract — negative/positive/zero for before/after/equal.' },
            { t: 'h', text: 'Inner classes (a quick tour)' },
            { t: 'p', text: '**Inner classes** are classes defined within other classes. Inner and outer classes can access each other\'s private members.' },
            { t: 'table', head: ['Kind', 'One line'], rows: [
              ['Regular inner', 'a class inside a class that shares its data'],
              ['Static inner', 'a class inside a class that works independently — no connection to an outer object'],
              ['Local inner', 'a class inside a method — born and dies there'],
              ['Anonymous inner', 'a one-time class with no name — use and forget'],
            ]},
            { t: 'quiz', quizId: 'quiz-ch10-interface', title: 'Pop Quiz — Interfaces', questions: [
              { type: 'mcq', prompt: 'What may an interface contain?',
                options: [
                  'Instance variables and method definitions',
                  'Method headings and defined constants only',
                  'Constructors',
                  'Private methods with bodies',
                ],
                answer: 1, explain: 'Interfaces specify headings (no bodies) and public static final constants — no instance variables, no implementations.' },
              { type: 'mcq', prompt: 'How many interfaces may one class implement?',
                options: ['One, like base classes', 'Any number', 'Two', 'None'],
                answer: 1, explain: 'A class extends exactly ONE base class but can implement as many interfaces as it likes — Java\'s answer to multiple inheritance.' },
              { type: 'mcq', prompt: 'What must an implementing class do with the interface\'s methods?',
                options: [
                  'Define all of them, and make them public',
                  'Define at least one',
                  'Make them static',
                  'Nothing — they are inherited',
                ],
                answer: 0, explain: 'The contract is all-or-nothing: every heading must be implemented, and all implementing methods must be public.' },
              { type: 'output', prompt: 'x implements Comparable. What does `x.compareTo(y) < 0` mean?',
                code: '// x and y are Comparable objects\n// if (x.compareTo(y) < 0) ...',
                options: ['x equals y', 'x comes before y', 'x comes after y', 'compile error'],
                answer: 1, explain: 'Negative return = the calling object (x) comes before the parameter (y) — the same sign convention as String.compareTo.' },
              { type: 'mcq', prompt: 'Which is TRUE about inner and outer classes?',
                options: [
                  'They cannot share names',
                  'They have access to each other\'s private members',
                  'The inner class must be public',
                  'They must be in different files',
                ],
                answer: 1, explain: 'Nesting grants mutual access to private members — the point of putting, say, an Engine inside a Car.' },
            ]},
          ],
        },
      ],
    },
  ],
};
