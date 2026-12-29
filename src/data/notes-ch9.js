// Study notes — Chapter 9: Inheritance, week 9
export const week9 = {
  id: 'week9',
  week: 9,
  title: 'Inheritance',
  subtitle: 'Build new classes from existing ones: extends, super, method overriding with its precise rules, protected access, and the Object class.',
  chapters: [
    {
      id: 'ch9',
      title: 'Inheritance',
      topics: [
        // ---------- basics ----------
        {
          id: 'ch9-basics',
          title: 'Inheritance Fundamentals & super',
          goal: 'Create a derived class, understand what it inherits and what it cannot reach, and call the parent with super.',
          blocks: [
            { t: 'p', text: '**Inheritance** creates a new class (the **derived class**) from an existing one (the **base class**), extending it with new methods and fields. Its key advantage: **code reuse**.' },
            { t: 'table', head: ['Also called', 'Role'], rows: [
              ['Base class / superclass / **parent class**', 'the existing class being extended'],
              ['Derived class / subclass / **child class**', 'the specialised class that inherits'],
            ]},
            { t: 'code', caption: 'The extends syntax', code:
`public class subClassName extends superClassName {
    // new instance variables
    // new methods
}

public class HourlyEmployee extends Employee {
    public HourlyEmployee() {
        super();                    // invoke the no-arg constructor of the superclass
        super.superClassMethod();   // call a superclass method
    }
}` },
            { t: 'callout', kind: 'key', title: 'What a subclass automatically gets', text: 'All the **instance variables, static variables and public methods** of the superclass — but **no access to the private fields** of the superclass.' },
            { t: 'code', caption: 'The Dog example', code:
`class Animal {
    void eat() {
        System.out.println("This animal eats food");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("The dog barks");
    }
}

Dog d = new Dog();
d.eat();    // inherited from Animal
d.bark();   // special to Dog` },
            { t: 'h', text: 'super — reaching into the parent' },
            { t: 'list', items: [
              '`super()` — invokes the **no-argument constructor** of the superclass',
              '`super.method()` — calls a **method** of the superclass',
            ]},
            { t: 'h', text: 'Family vocabulary' },
            { t: 'p', text: 'If A is the parent of B: A is an **ancestor** class, B is a **descendant**. An object of a derived class has the type of the derived class **and** of the base class and every ancestor.' },
            { t: 'quiz', quizId: 'quiz-ch9-basics', title: 'Pop Quiz — Inheritance Basics', questions: [
              { type: 'mcq', prompt: 'What does a subclass automatically inherit?',
                options: [
                  'Everything, including private fields',
                  'Instance variables, static variables and public methods — but not private fields directly',
                  'Only constructors',
                  'Nothing — inheritance is opt-in per member',
                ],
                answer: 1, explain: 'Private members exist in the subclass but are not accessible by name from it — that is what `protected` (next topic) solves.' },
              { type: 'output', prompt: 'What does this print?',
                code: 'class A { void hi() { System.out.println("A"); } }\nclass B extends A { void yo() { System.out.println("B"); } }\n// main:\nB b = new B();\nb.hi();\nb.yo();',
                options: ['A then B', 'B then A', 'compile error — b.hi() not allowed', 'A only'],
                answer: 0, explain: 'B inherits hi() from A and adds yo(). Both calls are legal on a B object.' },
              { type: 'mcq', prompt: 'What does `super()` do in a subclass constructor?',
                options: [
                  'Creates a new superclass object',
                  'Invokes the no-argument constructor of the superclass',
                  'Calls the main method',
                  'Nothing — it is documentation',
                ],
                answer: 1, explain: 'super() runs the parent\'s no-arg constructor so inherited fields are initialised properly; super.method() is the method-call form.' },
              { type: 'mcq', prompt: 'The main advantage of inheritance is…',
                options: ['faster execution', 'code reuse', 'smaller files', 'automatic testing'],
                answer: 1, explain: 'The lecture names code reuse as the headline benefit — extend what exists instead of rewriting it.' },
              { type: 'truefalse', prompt: 'If class A is an ancestor of class B, an object of B also has the type A.',
                options: ['True', 'False'],
                answer: 0, explain: 'A derived-class object carries the type of its class and of every ancestor — the fact that makes polymorphism (Chapter 10) possible.' },
            ]},
          ],
        },
        // ---------- overriding ----------
        {
          id: 'ch9-overriding',
          title: 'Overriding Methods',
          goal: 'Redefine inherited methods — following the exact rules on return types and visibility, and never confusing overriding with overloading.',
          blocks: [
            { t: 'p', text: 'A derived class inherits the base class\'s methods. When the derived class needs a **different definition**, it can **redefine** — **override** — the method.' },
            { t: 'code', caption: 'The Mama cake example', code:
`class Mama {
    void makeCake() {
        System.out.println("Normal Cake");
    }
}

class Son extends Mama {
    @Override
    void makeCake() {
        System.out.println("Cake with chocolate");
    }
}

Mama m = new Son();
m.makeCake();      // prints "Cake with chocolate"` },
            { t: 'callout', kind: 'key', title: 'Same signature, new body', text: 'Overriding keeps the **exact same signature** (name + parameters) and replaces the body. Overloading shares a name with **different parameters** — completely different mechanism.' },
            { t: 'h', text: 'The precise rules' },
            { t: 'list', items: [
              'A method with the **`final` modifier cannot be overridden**',
              'The return type **cannot change** — with one exception: if it is a class type, it may change to a **descendant** class type',
              'Visibility may **widen** (private → public is allowed) but **never narrow** (public → private is an error)',
              '`@Override` is the annotation that asks the compiler to verify you really are overriding',
            ]},
            { t: 'code', caption: 'Return types: the dog rule', code:
`class Animal {
    Animal getAnimal() { return new Animal(); }
}

class Dog extends Animal {
    @Override
    Dog getAnimal() { return new Dog(); }   // LEGAL: Dog is a descendant
    // Animal getAnimal() in the PARENT is fine;
    // returning a MORE GENERAL type from the child would NOT be
}` },
            { t: 'callout', kind: 'tip', title: 'The lecture\'s memory hook', text: '"You asked me for an animal, I gave you a dog — a dog **is** an animal ✅. You asked me for a dog, I gave you a general animal ❌." The child may specialise the return type, never generalise it.' },
            { t: 'h', text: 'Overloading vs overriding — the kitchen analogy' },
            { t: 'table', head: ['', 'Overloading', 'Overriding'], rows: [
              ['Idea', 'the same cook, more than one way of doing the same thing', 'a father cook and a son cook; the son changes the father\'s method'],
              ['Parameters', '**must differ**', 'must be **identical**'],
              ['Where', 'one class', 'across a base/derived pair'],
              ['Resolved', 'at compile time', 'at run time (dynamic binding)'],
            ]},
            { t: 'quiz', quizId: 'quiz-ch9-overriding', title: 'Pop Quiz — Overriding', questions: [
              { type: 'output', prompt: 'What does this print?',
                code: 'class Mama { void makeCake() { System.out.println("Normal"); } }\nclass Son extends Mama { void makeCake() { System.out.println("Choco"); } }\nMama m = new Son();\nm.makeCake();',
                options: ['Normal', 'Choco', 'Normal then Choco', 'compile error'],
                answer: 1, explain: 'The object is a Son, and Son overrides makeCake — the Son\'s version runs even though the variable is typed Mama.' },
              { type: 'mcq', prompt: 'Which method CANNOT be overridden?',
                options: ['A public method', 'A method with the final modifier', 'A protected method', 'Any method in a subclass'],
                answer: 1, explain: 'final locks the method definition — attempting to override it is a compile error.' },
              { type: 'mcq', prompt: 'Base method is `private void setValue(int a)`. The subclass defines `public void setValue(int a)`. Legal?',
                options: [
                  'No — signatures must match exactly',
                  'Yes — overriding may widen visibility (private → public), never narrow it',
                  'No — private methods cannot be overridden even to public',
                  'Only with @Override',
                ],
                answer: 1, explain: 'The lecture rule: an override can change private → public, but public → private is an error.' },
              { type: 'mcq', prompt: 'Base class method returns `Animal`. Which return type may the overriding method in the subclass use?',
                options: ['Animal only', 'Dog (a descendant of Animal)', 'Object (a general ancestor)', 'Any type'],
                answer: 1, explain: 'The exception to "same return type": a class return type may change to a MORE SPECIALISED (descendant) type — "I asked for an animal, got a dog" ✅.' },
              { type: 'mcq', prompt: 'Which is the defining difference from overloading?',
                options: [
                  'Overriding needs the same parameter list; overloading needs a different one',
                  'Overriding happens in one class',
                  'Overloading only works on constructors',
                  'There is no difference',
                ],
                answer: 0, explain: 'Overriding = same signature, new body, across parent/child. Overloading = same name, different parameters, resolved at compile time.' },
            ]},
          ],
        },
        // ---------- protected / package / Object ----------
        {
          id: 'ch9-access-object',
          title: 'protected, Package Access & the Object Class',
          goal: 'Open access to subclasses with protected, understand default package access, and use getClass/instanceof from Object.',
          blocks: [
            { t: 'h', text: 'protected — visible to family' },
            { t: 'callout', kind: 'key', title: 'The access ladder', text: '`private` blocks everyone → `protected` admits **its own class, derived classes, and same-package classes** → `public` admits everyone. A derived class cannot directly touch the **private** instance variables of its base — protected is the sanctioned middle ground.' },
            { t: 'h', text: 'Package access — the silent default' },
            { t: 'p', text: 'Members with **no modifier at all** get **package access**: usable by name inside any class in the **same package**, and nowhere else.' },
            { t: 'callout', kind: 'warning', title: 'Forgetting a modifier is a decision', text: 'Leaving off public/private/protected does not mean "unrestricted" — it silently selects package access. Always write the modifier you mean.' },
            { t: 'h', text: 'The Object class — everybody\'s ancestor' },
            { t: 'p', text: 'In Java, **every class is a derived class of `Object`**. Two inherited tools matter here:' },
            { t: 'code', caption: 'getClass and instanceof', code:
`// getClass — the exact class of an object (cannot be overridden)
if (obj1.getClass() == obj2.getClass())
    System.out.println("The objects belong to the same class");

// instanceof — true for the class OR any descendant class
if (obj1 instanceof ClassName)
    System.out.println("obj1 is of ClassName or a descendent of it");` },
            { t: 'callout', kind: 'key', title: 'getClass vs instanceof', text: '`getClass` asks "exactly which class?" — `getClass() == getClass()` means **same exact class**. `instanceof` asks "is it this class **or any descendant**?" — a Dog **instanceof** Animal is true.' },
            { t: 'quiz', quizId: 'quiz-ch9-access-object', title: 'Pop Quiz — protected & Object', questions: [
              { type: 'mcq', prompt: 'Which modifier lets a subclass access a member while still blocking unrelated classes?',
                options: ['private', 'protected', 'public', 'static'],
                answer: 1, explain: 'protected = own class + subclasses (+ same package). It exists precisely so children can reach inherited state that private would hide.' },
              { type: 'mcq', prompt: 'A field declared with NO access modifier is accessible…',
                options: ['everywhere', 'only within its own class', 'by classes in the same package only', 'only by subclasses'],
                answer: 2, explain: 'No modifier = package access (the default): same-package classes only, not outside the package.' },
              { type: 'output', prompt: 'Dog extends Animal. What does `new Dog() instanceof Animal` evaluate to?',
                code: 'class Animal {}\nclass Dog extends Animal {}\n// Dog d = new Dog();\n// d instanceof Animal → ?',
                options: ['true', 'false', 'compile error', 'only true if Animal is abstract'],
                answer: 0, explain: 'instanceof returns true for the class OR any of its descendants — a Dog IS an Animal.' },
              { type: 'output', prompt: 'One object is a Dog, the other a Cat (both extend Animal). What does `d.getClass() == c.getClass()` evaluate to?',
                options: ['true', 'false', 'compile error', 'runtime exception'],
                answer: 1, explain: 'getClass returns the EXACT class — Dog and Cat are different classes, so the comparison is false even though both are Animals.' },
              { type: 'truefalse', prompt: 'Every Java class is ultimately derived from the class Object.',
                options: ['True', 'False'],
                answer: 0, explain: 'Object is the root of the class hierarchy — equals, toString and getClass (which cannot be overridden) come from it.' },
            ]},
          ],
        },
      ],
    },
  ],
};
