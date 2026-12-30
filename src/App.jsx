import React, { lazy, Suspense, useEffect, useState } from 'react';
import './App.css';

// pages are code-split: each route loads its own chunk on first visit,
// so the initial bundle only carries the shell
const NotesPage = lazy(() => import('./pages/NotesPage.jsx'));
const McqPage = lazy(() => import('./pages/McqPage.jsx'));
const TutorialsPage = lazy(() => import('./pages/TutorialsPage.jsx'));
const CodeLabPage = lazy(() => import('./pages/CodeLabPage.jsx'));
const ReferencePage = lazy(() => import('./pages/ReferencePage.jsx'));
const ExamPage = lazy(() => import('./pages/ExamPage.jsx'));
const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'));

const NAV = [
  { id: 'notes', label: 'Study Notes', component: NotesPage },
  { id: 'mcq', label: 'MCQ Bank', component: McqPage },
  { id: 'exam', label: 'Mock Exam', component: ExamPage },
  { id: 'tutorials', label: 'Tutorial Guide', component: TutorialsPage },
  { id: 'codelab', label: 'Code Lab', component: CodeLabPage },
  { id: 'reference', label: 'Reference', component: ReferencePage },
  { id: 'progress', label: 'Progress', component: DashboardPage },
];

function currentRoute() {
  // strip the leading #/ and any ?query=… (bank selection etc.) before matching
  const hash = window.location.hash.replace('#/', '').replace('#', '').split('?')[0];
  return NAV.find((n) => n.id === hash)?.id || 'notes';
}

export default function App() {
  const [route, setRoute] = useState(currentRoute);

  useEffect(() => {
    const onHash = () => setRoute(currentRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  function navigate(id) {
    window.location.hash = `/${id}`;
    setRoute(id);
    window.scrollTo({ top: 0 });
  }

  const Page = NAV.find((n) => n.id === route)?.component;

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-inner">
          <a
            className="brand"
            href="#/notes"
            onClick={(e) => { e.preventDefault(); navigate('notes'); }}
          >
            <span className="brand-mark" aria-hidden="true">{'{}'}</span>
            <span className="brand-name">CSMadeEasy</span>
            <span className="brand-course">WIX1002 · Fundamentals of Programming</span>
          </a>
          <nav className="app-nav" aria-label="Main">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#/${n.id}`}
                className={`nav-link${route === n.id ? ' active' : ''}`}
                aria-current={route === n.id ? 'page' : undefined}
                onClick={(e) => { e.preventDefault(); navigate(n.id); }}
              >
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="app-shell">
        <Suspense fallback={<div className="page-loading" role="status">Loading…</div>}>
          <Page />
        </Suspense>
      </main>

      <footer className="app-footer">
        <p>Study notes, quizzes and answers are built from the WIX1002 course materials. Progress is saved in this browser only.</p>
      </footer>
    </div>
  );
}
