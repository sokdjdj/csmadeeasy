// Curated YouTube videos, one POOL per week/chapter (up to 3 videos).
// Every topic in the chapter shows the same pool — "further watching for
// this week" — so students get a consistent, high-quality set.
// Channels verified for quality + engagement: Alex Lee (calm, course-paced),
// Bro Code (high-energy, topic-per-video). Views checked Dec 2026.

export const weekVideos = {
  // Chapter 2 — Java Fundamentals
  ch2: [
    {
      title: 'Learn Java in 14 Minutes (seriously)',
      channel: 'Alex Lee', length: '14:00', videoId: 'RRubcjpTkks',
      url: 'https://www.youtube.com/watch?v=RRubcjpTkks', views: '5.7M',
      why: 'The whole chapter compressed: variables, types, Strings, printing, operators — by a teacher who remembers what confusing feels like.',
    },
    {
      title: 'Java Full Course 🍦',
      channel: 'Bro Code', length: '12:57:00', videoId: 'xk4_1vDrzzo',
      url: 'https://www.youtube.com/watch?v=xk4_1vDrzzo', views: '13.7M',
      why: 'The famous 13-hour course — the fundamentals chapters cover this week; keep it bookmarked for every later chapter too.',
    },
    {
      title: 'Generate random numbers using Java!',
      channel: 'Bro Code', length: '5:01',
      url: 'https://www.youtube.com/results?search_query=bro+code+generate+random+numbers+java',
      why: 'The Random class and Math.random — both approaches the week ends with, in five minutes.',
    },
  ],

  // Chapter 3 — Selection
  ch3: [
    {
      title: 'Learn Java in 14 Minutes (seriously)',
      channel: 'Alex Lee', length: '14:00', videoId: 'RRubcjpTkks',
      url: 'https://www.youtube.com/watch?v=RRubcjpTkks', views: '5.7M',
      why: 'The if/else section appears with everything else in context — the best single rewatch for this week.',
    },
    {
      title: 'Java if statements are easy!',
      channel: 'Bro Code', length: '13:29', videoId: 'Q_ll-EKocuI',
      url: 'https://www.youtube.com/watch?v=Q_ll-EKocuI',
      why: 'if / else-if / else and nesting — exactly the ladder logic and dangling-else traps this chapter quizzes on.',
    },
    {
      title: 'Learn the Java ternary operator in 5 minutes!',
      channel: 'Bro Code', length: '5:51',
      url: 'https://www.youtube.com/results?search_query=bro+code+ternary+operator+java',
      why: 'The ?: operator — the compact two-branch expression from the last topic.',
    },
  ],

  // Chapter 4 — Repetition
  ch4: [
    {
      title: 'While Loop Java Tutorial #37',
      channel: 'Alex Lee', length: '8:51',
      url: 'https://www.youtube.com/results?search_query=alex+lee+while+loop+java',
      why: 'while loops — pretest logic, counter and sentinel patterns, from the course-paced teacher.',
    },
    {
      title: 'Java For Loop Tutorial #23',
      channel: 'Alex Lee', length: '7:54',
      url: 'https://www.youtube.com/results?search_query=alex+lee+for+loop+java',
      why: 'The three-part for header (init; condition; update) explained piece by piece.',
    },
    {
      title: 'Learn BREAK & CONTINUE in 2 minutes!',
      channel: 'Bro Code', length: '2:12',
      url: 'https://www.youtube.com/results?search_query=bro+code+break+continue+java',
      why: 'The difference between break and continue, ultra-compressed — the exact distinction the quiz drills.',
    },
  ],

  // Chapter 5 — Arrays
  ch5: [
    {
      title: 'Arrays In Java Tutorial #10',
      channel: 'Alex Lee', length: '9:26',
      url: 'https://www.youtube.com/results?search_query=alex+lee+arrays+in+java',
      why: 'Declaration, indexing, default values — the foundation topic in nine minutes.',
    },
    {
      title: '2D Array Java Tutorial #11',
      channel: 'Alex Lee', length: '8:34',
      url: 'https://www.youtube.com/results?search_query=alex+lee+2d+array+java',
      why: 'Rows, columns, and tables — bridges into the multidimensional topic.',
    },
    {
      title: 'How to SEARCH an ARRAY easy!',
      channel: 'Bro Code', length: '7:30',
      url: 'https://www.youtube.com/results?search_query=bro+code+search+an+array+easy',
      why: 'Linear search, in isolation — one of the chapter\'s three classic algorithms.',
    },
  ],

  // Chapter 6 — Methods
  ch6: [
    {
      title: 'Methods in Java Tutorial #26',
      channel: 'Alex Lee', length: '5:17', videoId: 'cCgOESMQe44',
      url: 'https://www.youtube.com/watch?v=cCgOESMQe44', views: '535K',
      why: '535K views, 17.5K likes — his best-loved pure-topic video. Methods in five minutes.',
    },
    {
      title: 'Learn the STATIC keyword in 8 minutes!',
      channel: 'Bro Code', length: '8:01',
      url: 'https://www.youtube.com/results?search_query=bro+code+static+keyword+java',
      why: 'Static methods and variables — including why main is static.',
    },
    {
      title: 'Parameters in Java Tutorial #28',
      channel: 'Alex Lee', length: '8:44',
      url: 'https://www.youtube.com/results?search_query=alex+lee+parameters+java',
      why: 'Parameter passing — call-by-value, the exact content of the chapter\'s key topic.',
    },
  ],

  // Chapter 7 — File I/O
  ch7: [
    {
      title: 'How to WRITE FILES with Java in 8 minutes!',
      channel: 'Bro Code', length: '8:32',
      url: 'https://www.youtube.com/results?search_query=bro+code+write+files+java',
      why: 'PrintWriter writing — the chapter\'s first half.',
    },
    {
      title: 'How to READ FILES with Java in 8 minutes!',
      channel: 'Bro Code', length: '6:54',
      url: 'https://www.youtube.com/results?search_query=bro+code+read+files+java',
      why: 'File reading end to end, including the end-of-file loop.',
    },
    {
      title: 'Files In Java — Read Text File Easily #38',
      channel: 'Alex Lee', length: '7:48',
      url: 'https://www.youtube.com/results?search_query=alex+lee+read+text+file+java',
      why: 'The Scanner-approach this course teaches, from the alternative voice.',
    },
  ],

  // Chapter 8 — Classes
  ch8: [
    {
      title: 'Learn Java Object Oriented Programming in 10 minutes!',
      channel: 'Bro Code', length: '9:51',
      url: 'https://www.youtube.com/results?search_query=bro+code+object+oriented+programming+10+minutes',
      why: 'Classes and objects from zero — the perfect first watch for this chapter.',
    },
    {
      title: 'Learn Java getters and setters in 10 minutes!',
      channel: 'Bro Code', length: '10:06',
      url: 'https://www.youtube.com/results?search_query=bro+code+getters+and+setters+java',
      why: 'Encapsulation with accessors/mutators — the chapter\'s core convention.',
    },
    {
      title: 'Learn CONSTRUCTORS in 10 minutes!',
      channel: 'Bro Code', length: '10:08',
      url: 'https://www.youtube.com/results?search_query=bro+code+constructors+10+minutes',
      why: 'Constructors, no-arg and parameterised — exactly what the chapter\'s first topic covers.',
    },
  ],

  // Chapter 9 — Inheritance
  ch9: [
    {
      title: 'Inheritance in Java Tutorial',
      channel: 'Alex Lee', length: '~12:00', videoId: 'zbVAU7lK25Q',
      url: 'https://www.youtube.com/watch?v=zbVAU7lK25Q', views: '~600K',
      why: 'His gaming-mouse example makes extends click — one of his most-loved concept videos.',
    },
    {
      title: 'Learn Java METHOD OVERRIDING in 4 minutes!',
      channel: 'Bro Code', length: '4:33',
      url: 'https://www.youtube.com/results?search_query=bro+code+method+overriding+java',
      why: 'Overriding in four minutes — the exact rules the chapter quizzes on.',
    },
    {
      title: 'Learn the Java super keyword in 10 minutes!',
      channel: 'Bro Code', length: '10:30',
      url: 'https://www.youtube.com/results?search_query=bro+code+super+keyword+java',
      why: 'super() and super.method() — the mechanism the chapter\'s code uses.',
    },
  ],

  // Chapter 10 — Polymorphism
  ch10: [
    {
      title: 'Polymorphism In Java Tutorial #92',
      channel: 'Alex Lee', length: '5:15',
      url: 'https://www.youtube.com/results?search_query=alex+lee+polymorphism+java', views: '379K',
      why: 'His top performer of the last 30 uploads (5.4x channel average) — polymorphism in five minutes.',
    },
    {
      title: 'Learn INTERFACES in 6 minutes!',
      channel: 'Bro Code', length: '6:16',
      url: 'https://www.youtube.com/results?search_query=bro+code+interfaces+java',
      why: 'The interface contract — implements, many interfaces, the exam distinctions.',
    },
    {
      title: 'Learn Java abstraction in 9 minutes!',
      channel: 'Bro Code', length: '9:34',
      url: 'https://www.youtube.com/results?search_query=bro+code+abstraction+java+9+minutes',
      why: 'Abstract classes and methods — the placeholder concept, in isolation.',
    },
  ],
};

// Map each notes topic id to its week's pool key.
export const topicVideoPool = {
  // week 2 / ch2
  'ch2-variables': 'ch2', 'ch2-operators': 'ch2', 'ch2-casting': 'ch2',
  'ch2-string': 'ch2', 'ch2-input': 'ch2', 'ch2-output': 'ch2',
  'ch2-comments': 'ch2', 'ch2-random': 'ch2',
  // week 3 / ch3
  'ch3-conditions': 'ch3', 'ch3-if': 'ch3', 'ch3-switch': 'ch3',
  // week 4 / ch4
  'ch4-while': 'ch4', 'ch4-for': 'ch4', 'ch4-jumps': 'ch4',
  // week 5 / ch5
  'ch5-basics': 'ch5', 'ch5-2d': 'ch5', 'ch5-algorithms': 'ch5',
  // week 6 / ch6
  'ch6-defining': 'ch6', 'ch6-params': 'ch6', 'ch6-static': 'ch6',
  // week 7 / ch7
  'ch7-concepts': 'ch7', 'ch7-reading': 'ch7', 'ch7-binary': 'ch7',
  // week 8 / ch8
  'ch8-classes': 'ch8', 'ch8-variables': 'ch8', 'ch8-methods': 'ch8',
  // week 9 / ch9
  'ch9-basics': 'ch9', 'ch9-overriding': 'ch9', 'ch9-access-object': 'ch9',
  // week 10 / ch10
  'ch10-binding': 'ch10', 'ch10-casting': 'ch10', 'ch10-abstract': 'ch10',
  'ch10-interface': 'ch10',
};
