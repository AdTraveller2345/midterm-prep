import React, { useState, useMemo, useEffect } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { ChapterId, ExamTheme, Exercise } from '../types/content';
import { ExerciseState, StudyProgress } from '../hooks/useStudyProgress';
import { ExerciseCard } from '../components/ExerciseCard';

interface ExercisesViewProps {
  exercises: Exercise[];
  progress: StudyProgress;
  onStatusChange: (id: string, status: ExerciseState) => void;
  onScratchpadChange: (id: string, text: string) => void;
  initialFilter?: {
    chapter?: ChapterId;
    theme?: ExamTheme;
    source?: Exercise['sourceType'];
    highlightId?: string;
  };
}

export const ExercisesView: React.FC<ExercisesViewProps> = ({
  exercises,
  progress,
  onStatusChange,
  onScratchpadChange,
  initialFilter,
}) => {
  const [chapterFilter, setChapterFilter] = useState<string>(
    initialFilter?.chapter ? String(initialFilter.chapter) : 'all'
  );
  const [themeFilter, setThemeFilter] = useState<string>(initialFilter?.theme ?? 'all');
  const [sourceFilter, setSourceFilter] = useState<string>(initialFilter?.source ?? 'all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (initialFilter?.chapter) setChapterFilter(String(initialFilter.chapter));
    else if (initialFilter && !initialFilter.chapter) setChapterFilter('all');

    if (initialFilter?.theme) setThemeFilter(initialFilter.theme);
    else if (initialFilter && !initialFilter.theme) setThemeFilter('all');

    if (initialFilter?.source) setSourceFilter(initialFilter.source);
    else if (initialFilter && !initialFilter.source) setSourceFilter('all');

    if (initialFilter?.highlightId) {
      setTimeout(() => {
        const el = document.getElementById(initialFilter.highlightId!);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }
  }, [initialFilter]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return exercises.filter((ex) => {
      if (chapterFilter !== 'all' && !ex.chapterIds.includes(Number(chapterFilter) as ChapterId)) {
        return false;
      }
      if (themeFilter !== 'all' && ex.theme !== themeFilter) return false;
      if (sourceFilter !== 'all' && ex.sourceType !== sourceFilter) return false;

      const st = progress.exerciseStatus[ex.id] ?? 'todo';
      if (statusFilter !== 'all' && st !== statusFilter) return false;

      if (q) {
        const hay = `${ex.title} ${ex.sourceLabel} ${ex.problem} ${ex.theoremsUsed.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [exercises, chapterFilter, themeFilter, sourceFilter, statusFilter, search, progress.exerciseStatus]);

  const solvedCount = filtered.filter((e) => progress.exerciseStatus[e.id] === 'solved').length;

  const clearFilters = () => {
    setChapterFilter('all');
    setThemeFilter('all');
    setSourceFilter('all');
    setStatusFilter('all');
    setSearch('');
  };

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Exercises & Worked Solutions Bank</h1>
          <p className="page-subtitle">
            All Chapters 1–6 questions from Past Midterms, Practice Midterms, Past Finals/Retakes, and
            curated Blue/Orange lecture-note exercises — with progressive Hints, Proof Skeletons, and Full Solutions.
          </p>
        </div>
        <div className="pill pill-green" style={{ fontSize: '0.84rem', padding: '0.35rem 0.75rem' }}>
          {solvedCount} / {filtered.length} shown solved
        </div>
      </header>

      <div className="filter-bar">
        <div style={{ position: 'relative' }}>
          <Search
            size={14}
            style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)' }}
          />
          <input
            className="filter-input"
            style={{ paddingLeft: '1.9rem' }}
            placeholder="Search problems or theorems..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select className="filter-select" value={chapterFilter} onChange={(e) => setChapterFilter(e.target.value)}>
          <option value="all">All Chapters (1–6)</option>
          <option value="2">Chapter 2: Proofs</option>
          <option value="3">Chapter 3: Metrics & Norms</option>
          <option value="4">Chapter 4: Real Numbers</option>
          <option value="5">Chapter 5: Sequences</option>
          <option value="6">Chapter 6: Real Sequences</option>
        </select>

        <select className="filter-select" value={themeFilter} onChange={(e) => setThemeFilter(e.target.value)}>
          <option value="all">All Themes</option>
          <option value="sup-inf">Supremum & Infimum</option>
          <option value="metrics-norms">Metrics & Norms</option>
          <option value="real-sequences-limits">Real Limits & Standard Seqs</option>
          <option value="sequences-general">Metric/Normed Sequences</option>
          <option value="divergence-quantifiers">Divergence & Quantifiers</option>
          <option value="proof-methods">Proof Methods & Induction</option>
        </select>

        <select className="filter-select" value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)}>
          <option value="all">All Sources</option>
          <option value="past-midterm">Past Midterms (2020–2023)</option>
          <option value="practice-midterm">Practice Midterms (1 & 2)</option>
          <option value="past-final">Past Finals & Retakes (Ch. 1–6)</option>
          <option value="lecture-notes">Lecture Notes (Blue & Orange)</option>
        </select>

        <select className="filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All Statuses</option>
          <option value="todo">Unsolved</option>
          <option value="solved">Solved</option>
          <option value="flagged">Flagged for Review</option>
        </select>

        {(chapterFilter !== 'all' || themeFilter !== 'all' || sourceFilter !== 'all' || statusFilter !== 'all' || search) && (
          <button className="btn btn-sm" onClick={clearFilters}>
            <RotateCcw size={13} /> Reset
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)' }}>
          No exercises match these filters. Try resetting one of the dropdowns.
        </div>
      ) : (
        filtered.map((ex) => (
          <ExerciseCard
            key={ex.id}
            exercise={ex}
            status={progress.exerciseStatus[ex.id] ?? 'todo'}
            onStatusChange={(st) => onStatusChange(ex.id, st)}
            scratchpad={progress.scratchpads[ex.id] ?? ''}
            onScratchpadChange={(txt) => onScratchpadChange(ex.id, txt)}
          />
        ))
      )}
    </div>
  );
};
