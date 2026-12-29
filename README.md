# CSMadeEasy — WIX1002 Fundamentals of Programming

A dark-mode study companion for WIX1002 (Fundamentals of Programming, Java):

- **Study Notes** — chapters 2–10, simplified for understanding, with pop quizzes after every topic
- **MCQ Bank** — 180+ questions across 9 chapters, instant feedback, and a "review missed" mode
- **Tutorial Guide** — every tutorial and lab sheet (weeks 2–10) with a 4-level hint ladder and sample answers
- **Code Lab** — interactive visualizers: 7 sorts, 2 searches, Dijkstra/A* on three maps, stack, queue, BST, recursion, hash table, LRU cache — each with a step list and a Java skeleton guide
- **Reference** — 116 keywords, methods, and exceptions, each with an example and where it appears in the course

Progress (quiz scores, completed topics, missed questions) is stored in the browser's localStorage.

## Run locally

Requires Node.js (https://nodejs.org).

    npm install
    npm run dev

Then open http://localhost:5199 (or the address Vite prints).

## Build for deployment

    npm run build

The static site lands in `dist/` — drag that folder onto https://app.netlify.com/drop to deploy, or connect the repo for automatic deploys.
