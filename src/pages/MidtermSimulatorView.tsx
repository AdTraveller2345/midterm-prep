import React, { useState, useEffect, useMemo } from 'react';
import { Timer, Play, Pause, RotateCcw, Shuffle, CheckCircle2, FileCheck2 } from 'lucide-react';
import { ExamMetadata, Exercise } from '../types/content';
import { ExamAttemptRecord, ExerciseState, StudyProgress } from '../hooks/useStudyProgress';
import { ExerciseCard } from '../components/ExerciseCard';

interface MidtermSimulatorViewProps {
  exams: ExamMetadata[];
  exercises: Exercise[];
  progress: StudyProgress;
  onStatusChange: (id: string, status: ExerciseState) => void;
  onScratchpadChange: (id: string, text: string) => void;
  onRecordAttempt: (attempt: ExamAttemptRecord) => void;
}

function pickRandom<T>(arr: T[], excludeIds: Set<string>): T | undefined {
  const pool = arr.filter((x: unknown) => !excludeIds.has((x as Exercise).id));
  if (pool.length === 0) return undefined;
  return pool[Math.floor(Math.random() * pool.length)];
}

export const MidtermSimulatorView: React.FC<MidtermSimulatorViewProps> = ({
  exams,
  exercises,
  progress,
  onStatusChange,
  onScratchpadChange,
  onRecordAttempt,
}) => {
  const [activeExamTitle, setActiveExamTitle] = useState<string | null>(null);
  const [activeExamId, setActiveExamId] = useState<string | null>(null);
  const [activeProblems, setActiveProblems] = useState<Exercise[]>([]);
  const [durationSec, setDurationSec] = useState(90 * 60);
  const [remainingSec, setRemainingSec] = useState(90 * 60);
  const [running, setRunning] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [savedScore, setSavedScore] = useState(false);

  useEffect(() => {
    if (!running || submitted) return;
    const id = window.setInterval(() => {
      setRemainingSec((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, submitted]);

  const startPastExam = (exam: ExamMetadata) => {
    const qs = exercises.filter((e) => e.examGroupId === exam.id);
    setActiveExamId(exam.id);
    setActiveExamTitle(exam.title);
    setActiveProblems(qs);
    setDurationSec(exam.durationMinutes * 60);
    setRemainingSec(exam.durationMinutes * 60);
    setRunning(true);
    setSubmitted(false);
    setScores({});
    setSavedScore(false);
  };

  const startCustomMock = () => {
    // Classic 4-slot TU/e Analysis 1 Midterm structure:
    // Slot 1: Sup/Inf (Ch. 4)
    // Slot 2: Metrics & Norms (Ch. 3)
    // Slot 3: Real Limits / Standard Sequences (Ch. 6)
    // Slot 4: Monotone / Metric Sequence / Divergence & Quantifiers (Ch. 2, 5, 6)
    const examGrade = exercises.filter((e) => e.sourceType !== 'lecture-notes');
    const used = new Set<string>();
    const chosen: Exercise[] = [];

    const slot1 = pickRandom(examGrade.filter((e) => e.theme === 'sup-inf'), used);
    if (slot1) {
      chosen.push(slot1);
      used.add(slot1.id);
    }
    const slot2 = pickRandom(examGrade.filter((e) => e.theme === 'metrics-norms'), used);
    if (slot2) {
      chosen.push(slot2);
      used.add(slot2.id);
    }
    const slot3 = pickRandom(examGrade.filter((e) => e.theme === 'real-sequences-limits'), used);
    if (slot3) {
      chosen.push(slot3);
      used.add(slot3.id);
    }
    const slot4 = pickRandom(
      examGrade.filter(
        (e) =>
          e.theme === 'divergence-quantifiers' ||
          e.theme === 'sequences-general' ||
          e.theme === 'real-sequences-limits'
      ),
      used
    );
    if (slot4) {
      chosen.push(slot4);
      used.add(slot4.id);
    }

    setActiveExamId('custom-mock');
    setActiveExamTitle('Generated 4-Question Mock Midterm (Ch. 1–6)');
    setActiveProblems(chosen);
    setDurationSec(90 * 60);
    setRemainingSec(90 * 60);
    setRunning(true);
    setSubmitted(false);
    setScores({});
    setSavedScore(false);
  };

  const formatTime = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const pad = (n: number) => String(n).padStart(2, '0');
    return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  };

  const maxScore = activeProblems.length * 6;
  const totalScore = useMemo(
    () => activeProblems.reduce((sum, p) => sum + (scores[p.id] ?? 0), 0),
    [activeProblems, scores]
  );

  const handleSaveScore = () => {
    if (!activeExamTitle) return;
    onRecordAttempt({
      examId: activeExamTitle,
      score: totalScore,
      maxScore,
      date: new Date().toISOString().slice(0, 10),
    });
    setSavedScore(true);
  };

  if (!activeExamId) {
    return (
      <div>
        <header className="page-header">
          <div>
            <h1 className="page-title">Timed Midterm Simulator</h1>
            <p className="page-subtitle">
              Simulate exam conditions: solutions stay locked until you finish and click{' '}
              <strong>Submit & Reveal Solutions</strong>, then self-grade each problem out of 6 points
              (matching TU/e Analysis 1 grading).
            </p>
          </div>
          <button className="btn btn-primary" onClick={startCustomMock}>
            <Shuffle size={15} /> Generate Random 4-Question Mock
          </button>
        </header>

        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          {exams.map((exam) => {
            const count = exercises.filter((e) => e.examGroupId === exam.id).length;
            return (
              <div key={exam.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="pill pill-purple">{exam.year}</span>
                  <span className="pill">{count} Exercises (Ch. 1–6)</span>
                </div>
                <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.15rem' }}>{exam.title}</h3>
                {exam.note && (
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-muted)' }}>{exam.note}</p>
                )}
                <div style={{ marginTop: 'auto', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Timer size={14} /> {exam.durationMinutes} min suggested
                  </span>
                  <button className="btn btn-primary btn-sm" onClick={() => startPastExam(exam)}>
                    <Play size={13} /> Start Exam
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {progress.examAttempts.length > 0 && (
          <div className="card">
            <h3 style={{ margin: '0 0 0.7rem', fontSize: '1rem' }}>Past Simulator Attempts</h3>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Exam</th>
                  <th>Score</th>
                  <th>Dutch Grade Est. (10 × pts / max)</th>
                </tr>
              </thead>
              <tbody>
                {progress.examAttempts.map((a, idx) => (
                  <tr key={idx}>
                    <td>{a.date}</td>
                    <td>{a.examId}</td>
                    <td>
                      {a.score} / {a.maxScore}
                    </td>
                    <td>
                      <strong>{((10 * a.score) / Math.max(a.maxScore, 1)).toFixed(1)}</strong> / 10
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="timer-bar">
        <div>
          <div style={{ fontWeight: 700, fontSize: '1rem' }}>{activeExamTitle}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {submitted
              ? 'Submitted! Compare your paper proofs against the rigorous solutions and score each problem out of 6.'
              : 'Solutions & hints are hidden while the exam is in progress.'}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <span className="timer-clock" style={{ color: remainingSec < 300 ? 'var(--danger)' : 'var(--accent)' }}>
            {formatTime(remainingSec)}
          </span>
          {!submitted && (
            <>
              <button className="btn btn-sm" onClick={() => setRunning((r) => !r)}>
                {running ? <Pause size={13} /> : <Play size={13} />} {running ? 'Pause' : 'Resume'}
              </button>
              <button className="btn btn-sm" onClick={() => setRemainingSec(durationSec)}>
                <RotateCcw size={13} /> Reset
              </button>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setSubmitted(true);
                  setRunning(false);
                }}
              >
                <FileCheck2 size={14} /> Submit & Reveal Solutions
              </button>
            </>
          )}
          <button className="btn btn-sm" onClick={() => setActiveExamId(null)}>
            Exit Exam
          </button>
        </div>
      </div>

      {submitted && (
        <div className="card" style={{ marginBottom: '1.25rem', borderColor: 'var(--success)', background: 'var(--success-bg)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
            <div>
              <h3 style={{ margin: '0 0 0.25rem' }}>Self-Grading Rubric (6 pts per Exercise)</h3>
              <div style={{ fontSize: '0.9rem' }}>
                Total: <strong>{totalScore} / {maxScore}</strong> — Estimated Grade:{' '}
                <strong>{((10 * totalScore) / Math.max(maxScore, 1)).toFixed(1)} / 10</strong>
              </div>
            </div>
            <button
              className={`btn ${savedScore ? 'btn-success' : 'btn-primary'}`}
              onClick={handleSaveScore}
              disabled={savedScore}
            >
              <CheckCircle2 size={15} /> {savedScore ? 'Score Saved!' : 'Save Attempt to History'}
            </button>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '0.85rem' }}>
            {activeProblems.map((p, idx) => (
              <label key={p.id} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600 }}>
                Q{idx + 1}:
                <select
                  className="filter-select"
                  value={scores[p.id] ?? 0}
                  onChange={(e) => {
                    setScores((prev) => ({ ...prev, [p.id]: Number(e.target.value) }));
                    setSavedScore(false);
                  }}
                >
                  {[0, 1, 2, 3, 4, 5, 6].map((pt) => (
                    <option key={pt} value={pt}>
                      {pt} / 6
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </div>
      )}

      {activeProblems.map((ex, idx) => (
        <div key={ex.id}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.3rem' }}>
            QUESTION {idx + 1} OF {activeProblems.length}
          </div>
          <ExerciseCard
            exercise={ex}
            status={progress.exerciseStatus[ex.id] ?? 'todo'}
            onStatusChange={(st) => onStatusChange(ex.id, st)}
            scratchpad={progress.scratchpads[ex.id] ?? ''}
            onScratchpadChange={(txt) => onScratchpadChange(ex.id, txt)}
            hideSolutions={!submitted}
          />
        </div>
      ))}
    </div>
  );
};
