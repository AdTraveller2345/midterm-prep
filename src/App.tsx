import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  FileSpreadsheet,
  ClipboardList,
  Layers,
  Timer,
  Target,
  Search,
  Sun,
  Moon,
  Menu,
  X,
} from 'lucide-react';
import { CHAPTERS, ALL_EXERCISES, CHEATSHEET_TABS, MIDTERM_BLUEPRINT, PAST_MIDTERM_EXAMS } from './data';
import { ChapterId, CheatsheetTab, ExamTheme, Exercise } from './types/content';
import { useStudyProgress } from './hooks/useStudyProgress';
import { DashboardView } from './pages/DashboardView';
import { ChapterStudyView } from './pages/ChapterStudyView';
import { CheatsheetView } from './pages/CheatsheetView';
import { BlueprintView } from './pages/BlueprintView';
import { ExercisesView } from './pages/ExercisesView';
import { FlashcardsView } from './pages/FlashcardsView';
import { MidtermSimulatorView } from './pages/MidtermSimulatorView';
import { SearchModal, SearchHit } from './components/SearchModal';

type ViewMode = 'dashboard' | 'blueprint' | 'chapter' | 'cheatsheet' | 'exercises' | 'flashcards' | 'simulator';

export const App: React.FC = () => {
  const {
    progress,
    toggleTheme,
    setItemConfidence,
    toggleSectionReviewed,
    setExerciseStatus,
    setScratchpad,
    recordExamAttempt,
  } = useStudyProgress();

  const [view, setView] = useState<ViewMode>('dashboard');
  const [selectedChapter, setSelectedChapter] = useState<ChapterId>(2);
  const [highlightItemId, setHighlightItemId] = useState<string | null>(null);
  const [cheatsheetTab, setCheatsheetTab] = useState<CheatsheetTab['id']>('proofs');
  const [exerciseFilter, setExerciseFilter] = useState<{
    chapter?: ChapterId;
    theme?: ExamTheme;
    source?: Exercise['sourceType'];
    highlightId?: string;
  }>({});
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Global Ctrl+K or '/' search shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (
        e.key === '/' &&
        !searchOpen &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement)
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen]);

  const openChapter = (id: ChapterId, itemId?: string) => {
    setSelectedChapter(id);
    setHighlightItemId(itemId ?? null);
    setView('chapter');
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openExercises = (filter?: {
    chapter?: ChapterId;
    theme?: ExamTheme;
    source?: Exercise['sourceType'];
    highlightId?: string;
  }) => {
    setExerciseFilter(filter ?? {});
    setView('exercises');
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSelect = (hit: SearchHit) => {
    if (hit.kind === 'math-item' && hit.chapterId) {
      openChapter(hit.chapterId as ChapterId, hit.targetId);
    } else if (hit.kind === 'exercise') {
      openExercises({ highlightId: hit.targetId });
    } else if (hit.kind === 'cheatsheet') {
      if (hit.cheatsheetTabId) setCheatsheetTab(hit.cheatsheetTabId);
      setView('cheatsheet');
      setTimeout(() => {
        const el = document.getElementById(hit.targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    } else if (hit.kind === 'blueprint') {
      setView('blueprint');
      setTimeout(() => {
        const el = document.getElementById(hit.targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }
  };

  const solvedExercises = ALL_EXERCISES.filter((e) => progress.exerciseStatus[e.id] === 'solved').length;

  return (
    <div className="app-shell">
      {/* Mobile topbar */}
      <div className="mobile-topbar">
        <button className="btn btn-ghost btn-sm" onClick={() => setMobileNavOpen((v) => !v)}>
          {mobileNavOpen ? <X size={18} /> : <Menu size={18} />} Menu
        </button>
        <strong>Analysis 1 Prep (Ch. 1–6)</strong>
        <button className="btn btn-ghost btn-sm" onClick={() => setSearchOpen(true)}>
          <Search size={16} />
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`sidebar ${mobileNavOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="brand">
            <div className="brand-icon">ε</div>
            <div>
              <div className="brand-title">Analysis 1 Prep</div>
              <div className="brand-sub">Midterm • Chapters 1–6</div>
            </div>
          </div>
        </div>

        <button className="sidebar-search-btn" onClick={() => setSearchOpen(true)}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
            <Search size={14} /> Search notes & exams...
          </span>
          <span className="kbd">Ctrl K</span>
        </button>

        <nav className="nav-section">
          <div className="nav-section-label">Study Workspace</div>
          <button
            className={`nav-item ${view === 'dashboard' ? 'active' : ''}`}
            onClick={() => {
              setView('dashboard');
              setMobileNavOpen(false);
            }}
          >
            <LayoutDashboard size={16} /> Overview
          </button>
          <button
            className={`nav-item ${view === 'blueprint' ? 'active' : ''}`}
            onClick={() => {
              setView('blueprint');
              setMobileNavOpen(false);
            }}
          >
            <Target size={16} /> Q1–Q4 Blueprint
          </button>
          <button
            className={`nav-item ${view === 'cheatsheet' ? 'active' : ''}`}
            onClick={() => {
              setView('cheatsheet');
              setMobileNavOpen(false);
            }}
          >
            <FileSpreadsheet size={16} /> Midterm Cheatsheet
          </button>
          <button
            className={`nav-item ${view === 'exercises' ? 'active' : ''}`}
            onClick={() => openExercises()}
          >
            <ClipboardList size={16} /> Exercises & Solutions
            <span className="nav-badge">
              {solvedExercises}/{ALL_EXERCISES.length}
            </span>
          </button>
          <button
            className={`nav-item ${view === 'flashcards' ? 'active' : ''}`}
            onClick={() => {
              setView('flashcards');
              setMobileNavOpen(false);
            }}
          >
            <Layers size={16} /> Flashcard Drill
          </button>
          <button
            className={`nav-item ${view === 'simulator' ? 'active' : ''}`}
            onClick={() => {
              setView('simulator');
              setMobileNavOpen(false);
            }}
          >
            <Timer size={16} /> Midterm Simulator
          </button>
        </nav>

        <nav className="nav-section">
          <div className="nav-section-label">Chapters 1–6</div>
          {CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              className={`nav-item ${view === 'chapter' && selectedChapter === ch.id ? 'active' : ''}`}
              onClick={() => openChapter(ch.id)}
            >
              <BookOpen size={15} />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                Ch. {ch.number}: {ch.title}
              </span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span style={{ fontSize: '0.76rem', color: 'var(--text-faint)' }}>2WA30 / 2MBA40</span>
          <button className="btn btn-sm" onClick={toggleTheme} title="Toggle light/dark mode">
            {progress.theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
            {progress.theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {view === 'dashboard' && (
          <DashboardView
            chapters={CHAPTERS}
            exercises={ALL_EXERCISES}
            progress={progress}
            onOpenChapter={(id) => openChapter(id)}
            onOpenExercises={(f) => openExercises(f)}
            onOpenView={(v) => setView(v)}
          />
        )}

        {view === 'blueprint' && (
          <BlueprintView
            slots={MIDTERM_BLUEPRINT}
            exercises={ALL_EXERCISES}
            onOpenExercise={(exId) => openExercises({ highlightId: exId })}
            onPracticeTheme={(theme) => openExercises({ theme })}
            onOpenChapter={(cid) => openChapter(cid)}
          />
        )}

        {view === 'chapter' && (
          <ChapterStudyView
            chapters={CHAPTERS}
            chapterId={selectedChapter}
            onSelectChapter={(id) => openChapter(id)}
            progress={progress}
            onSetConfidence={setItemConfidence}
            onToggleSectionReviewed={toggleSectionReviewed}
            onPracticeChapter={(cid) => openExercises({ chapter: cid })}
            highlightItemId={highlightItemId}
          />
        )}

        {view === 'cheatsheet' && (
          <CheatsheetView tabs={CHEATSHEET_TABS} initialTabId={cheatsheetTab} />
        )}

        {view === 'exercises' && (
          <ExercisesView
            exercises={ALL_EXERCISES}
            progress={progress}
            onStatusChange={setExerciseStatus}
            onScratchpadChange={setScratchpad}
            initialFilter={exerciseFilter}
          />
        )}

        {view === 'flashcards' && (
          <FlashcardsView
            chapters={CHAPTERS}
            progress={progress}
            onSetConfidence={setItemConfidence}
          />
        )}

        {view === 'simulator' && (
          <MidtermSimulatorView
            exams={PAST_MIDTERM_EXAMS}
            exercises={ALL_EXERCISES}
            progress={progress}
            onStatusChange={setExerciseStatus}
            onScratchpadChange={setScratchpad}
            onRecordAttempt={recordExamAttempt}
          />
        )}
      </main>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        chapters={CHAPTERS}
        exercises={ALL_EXERCISES}
        cheatsheetTabs={CHEATSHEET_TABS}
        blueprintSlots={MIDTERM_BLUEPRINT}
        onSelect={handleSearchSelect}
      />
    </div>
  );
};
