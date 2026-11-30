import React from 'react';
import {
  BookOpen,
  FileSpreadsheet,
  Layers,
  Timer,
  ClipboardList,
  ArrowRight,
  Award,
  AlertCircle,
  Target,
} from 'lucide-react';
import { ChapterContent, ChapterId, ExamTheme, Exercise } from '../types/content';
import { StudyProgress } from '../hooks/useStudyProgress';
import { MathText } from '../components/MathText';

interface DashboardViewProps {
  chapters: ChapterContent[];
  exercises: Exercise[];
  progress: StudyProgress;
  onOpenChapter: (id: ChapterId) => void;
  onOpenExercises: (filter?: { chapter?: ChapterId; theme?: ExamTheme; source?: Exercise['sourceType'] }) => void;
  onOpenView: (view: 'blueprint' | 'cheatsheet' | 'flashcards' | 'simulator') => void;
}

const THEMES: { id: ExamTheme; label: string; desc: string; chapterHint: string }[] = [
  {
    id: 'sup-inf',
    label: 'Supremum & Infimum',
    desc: 'Alternative ε-characterization, Archimedean property, density of ℚ',
    chapterHint: 'Ch. 4',
  },
  {
    id: 'metrics-norms',
    label: 'Metrics & Norms',
    desc: 'Proving all 5 distance axioms, counterexamples, reverse triangle inequality',
    chapterHint: 'Ch. 3',
  },
  {
    id: 'real-sequences-limits',
    label: 'Real Limits & Standard Sequences',
    desc: 'Limit laws, Squeeze theorem, Monotone convergence, e, ⁿ√n, exponentials vs powers',
    chapterHint: 'Ch. 6',
  },
  {
    id: 'sequences-general',
    label: 'General Sequences in Metric/Normed Spaces',
    desc: 'ε-N proofs, uniqueness of limits, boundedness, ℝ² vector limits',
    chapterHint: 'Ch. 5',
  },
  {
    id: 'divergence-quantifiers',
    label: 'Divergence, Quantifiers & Contradiction',
    desc: 'Formal definitions, negating ∀/∃, divergence to ±∞, contradiction proofs',
    chapterHint: 'Ch. 2, 5, 6',
  },
  {
    id: 'proof-methods',
    label: 'Proof Mechanics & Induction',
    desc: 'Block-by-block proofs, pick & roll, natural induction, logical skeletons',
    chapterHint: 'Ch. 2',
  },
];

export const DashboardView: React.FC<DashboardViewProps> = ({
  chapters,
  exercises,
  progress,
  onOpenChapter,
  onOpenExercises,
  onOpenView,
}) => {
  const allItems = chapters.flatMap((c) => c.sections.flatMap((s) => s.items));
  const masteredItemsCount = allItems.filter((i) => progress.itemConfidence[i.id] === 'mastered').length;
  const totalSections = chapters.reduce((sum, c) => sum + c.sections.length, 0);
  const reviewedSectionsCount = chapters.reduce(
    (sum, c) => sum + c.sections.filter((s) => progress.reviewedSections[s.id]).length,
    0
  );
  const solvedExercisesCount = exercises.filter((e) => progress.exerciseStatus[e.id] === 'solved').length;
  const pastMidtermExercises = exercises.filter(
    (e) => e.sourceType === 'past-midterm' || e.sourceType === 'practice-midterm'
  );
  const solvedMidtermsCount = pastMidtermExercises.filter(
    (e) => progress.exerciseStatus[e.id] === 'solved'
  ).length;

  const overallPct = Math.round(
    ((masteredItemsCount / Math.max(allItems.length, 1)) * 0.4 +
      (reviewedSectionsCount / Math.max(totalSections, 1)) * 0.25 +
      (solvedExercisesCount / Math.max(exercises.length, 1)) * 0.35) *
      100
  );

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Analysis 1 — Midterm Prep Hub</h1>
          <p className="page-subtitle">
            Chapters 1–6 (Jim Portegies's Lecture Notes, 2WA30 / 2MBA40). Summaries, proof boilerplates,
            printable cheatsheets, flashcards, past midterms, and relevant final/retake exercises.
          </p>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={() => onOpenView('blueprint')}>
            <Target size={15} /> Q1–Q4 Blueprint & Boilerplates
          </button>
          <button className="btn" onClick={() => onOpenView('simulator')}>
            <Timer size={15} /> Timed Midterm Simulator
          </button>
          <button className="btn" onClick={() => onOpenView('cheatsheet')}>
            <FileSpreadsheet size={15} /> Open Cheatsheet
          </button>
        </div>
      </header>

      {/* KPI Strip */}
      <div className="grid-4" style={{ marginBottom: '1.35rem' }}>
        <div className="card">
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>OVERALL READINESS</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.2rem 0 0.45rem', color: 'var(--accent)' }}>
            {overallPct}%
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${overallPct}%` }} />
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>THEOREMS & DEFS MASTERED</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.2rem 0 0.2rem' }}>
            {masteredItemsCount} <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>/ {allItems.length}</span>
          </div>
          <button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => onOpenView('flashcards')}>
            Drill flashcards <ArrowRight size={13} />
          </button>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>PAST MIDTERM QUESTIONS</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.2rem 0 0.2rem' }}>
            {solvedMidtermsCount}{' '}
            <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>/ {pastMidtermExercises.length}</span>
          </div>
          <button
            className="btn btn-ghost btn-sm"
            style={{ paddingLeft: 0 }}
            onClick={() => onOpenExercises({ source: 'past-midterm' })}
          >
            Practice midterms <ArrowRight size={13} />
          </button>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>ALL EXERCISES SOLVED</div>
          <div style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.2rem 0 0.2rem' }}>
            {solvedExercisesCount}{' '}
            <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>/ {exercises.length}</span>
          </div>
          <button className="btn btn-ghost btn-sm" style={{ paddingLeft: 0 }} onClick={() => onOpenExercises()}>
            Browse full bank <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Exam Compendium Strategy Callout */}
      <div
        className="card"
        style={{
          marginBottom: '1.5rem',
          background: 'var(--accent-soft)',
          borderColor: 'var(--accent)',
          display: 'flex',
          gap: '0.85rem',
          alignItems: 'flex-start',
        }}
      >
        <Award size={20} color="var(--accent)" style={{ marginTop: '0.15rem', flexShrink: 0 }} />
        <div style={{ fontSize: '0.9rem' }}>
          <strong>Exam Compendium Strategy (Jim Portegies):</strong> (1) Memorize every Definition, Axiom,
          Proposition, and Theorem verbatim — use <strong>Recall Mode</strong> in each chapter or the{' '}
          <strong>Flashcards</strong> tab to test writing them from memory. (2) Drill exercises <em>by theme</em>{' '}
          (Sup/Inf, Metrics & Norms, Sequence Limits, Monotone/Recursive Sequences) without peeking at solutions first.
        </div>
      </div>

      {/* Chapters 1-6 Grid */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <BookOpen size={18} color="var(--accent)" /> Chapters 1–6 Study Modules
        </h2>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          {reviewedSectionsCount}/{totalSections} sections reviewed
        </span>
      </div>

      <div className="grid-3" style={{ marginBottom: '1.75rem' }}>
        {chapters.map((ch) => {
          const chItems = ch.sections.flatMap((s) => s.items);
          const chMastered = chItems.filter((i) => progress.itemConfidence[i.id] === 'mastered').length;
          const chEx = exercises.filter((e) => e.chapterIds.includes(ch.id));
          const chSolved = chEx.filter((e) => progress.exerciseStatus[e.id] === 'solved').length;
          const pct = Math.round((chMastered / Math.max(chItems.length, 1)) * 100);

          return (
            <div key={ch.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="pill pill-blue">Chapter {ch.number}</span>
                <span
                  className={`pill ${
                    ch.examWeight === 'Very High'
                      ? 'pill-red'
                      : ch.examWeight === 'High'
                      ? 'pill-amber'
                      : 'pill-teal'
                  }`}
                >
                  {ch.examWeight} Yield
                </span>
              </div>

              <h3 style={{ margin: 0, fontSize: '1.05rem', fontFamily: 'var(--font-serif)' }}>{ch.title}</h3>
              <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-muted)', flex: 1 }}>
                <MathText text={ch.subtitle} inline />
              </p>

              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
                <span>{chItems.length} defs & theorems</span>
                <span>
                  {chSolved}/{chEx.length} exercises
                </span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${pct}%` }} />
              </div>

              <div style={{ display: 'flex', gap: '0.45rem', marginTop: '0.25rem' }}>
                <button className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }} onClick={() => onOpenChapter(ch.id)}>
                  Study Chapter
                </button>
                <button
                  className="btn btn-sm"
                  onClick={() => onOpenExercises({ chapter: ch.id })}
                  title="Practice exercises for this chapter"
                >
                  <ClipboardList size={14} /> Practice
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Study by Recurring Exam Theme */}
      <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
        <Layers size={18} color="var(--accent)" /> Drill by Exam Compendium Theme
      </h2>
      <div className="grid-3" style={{ marginBottom: '1.5rem' }}>
        {THEMES.map((t) => {
          const matching = exercises.filter((e) => e.theme === t.id);
          const solved = matching.filter((e) => progress.exerciseStatus[e.id] === 'solved').length;
          return (
            <button
              key={t.id}
              className="card"
              style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '0.35rem', border: '1px solid var(--border)' }}
              onClick={() => onOpenExercises({ theme: t.id })}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <span style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--text)' }}>{t.label}</span>
                <span className="pill">{t.chapterHint}</span>
              </div>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{t.desc}</span>
              <span style={{ fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 600, marginTop: '0.25rem' }}>
                {solved}/{matching.length} solved →
              </span>
            </button>
          );
        })}
      </div>

      {/* Recent Exam Attempts */}
      {progress.examAttempts.length > 0 && (
        <div className="card">
          <h3 style={{ margin: '0 0 0.65rem', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <AlertCircle size={16} color="var(--accent)" /> Recent Simulator Scores
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {progress.examAttempts.slice(0, 6).map((a, idx) => (
              <div key={idx} className="pill pill-purple" style={{ padding: '0.3rem 0.7rem', fontSize: '0.8rem' }}>
                {a.examId}: {a.score}/{a.maxScore} ({Math.round((a.score / Math.max(a.maxScore, 1)) * 100)}%)
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
