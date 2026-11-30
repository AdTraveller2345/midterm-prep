import React, { useState } from 'react';
import {
  Target,
  Copy,
  Check,
  ArrowRight,
  CheckSquare,
  Sparkles,
  FileCode2,
  ClipboardList,
} from 'lucide-react';
import { ChapterId, ExamTheme, Exercise, MidtermSlotBlueprint } from '../types/content';
import { MathText } from '../components/MathText';

interface BlueprintViewProps {
  slots: MidtermSlotBlueprint[];
  exercises: Exercise[];
  onOpenExercise: (exerciseId: string) => void;
  onPracticeTheme: (theme: ExamTheme) => void;
  onOpenChapter: (chapterId: ChapterId) => void;
}

export const BlueprintView: React.FC<BlueprintViewProps> = ({
  slots,
  exercises,
  onOpenExercise,
  onPracticeTheme,
  onOpenChapter,
}) => {
  const [activeSlot, setActiveSlot] = useState<'all' | 1 | 2 | 3 | 4>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const exerciseMap = new Map(exercises.map((e) => [e.id, e]));

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1600);
    } catch {
      // Clipboard API unavailable
    }
  };

  const visibleSlots = activeSlot === 'all' ? slots : slots.filter((s) => s.slotNumber === activeSlot);

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Midterm Blueprint: Questions 1–4 & Boilerplates</h1>
          <p className="page-subtitle">
            Every Analysis 1 midterm follows a consistent 4-question structure across Chapters 1–6.
            Explore the exact archetypes that appear in Questions 1–4, past exam instances, and ready-to-write proof boilerplates.
          </p>
        </div>
      </header>

      {/* Slot selector tabs */}
      <div className="tabs">
        <button
          className={`tab-btn ${activeSlot === 'all' ? 'active' : ''}`}
          onClick={() => setActiveSlot('all')}
        >
          All 4 Questions (Overview)
        </button>
        {slots.map((slot) => (
          <button
            key={slot.id}
            className={`tab-btn ${activeSlot === slot.slotNumber ? 'active' : ''}`}
            onClick={() => setActiveSlot(slot.slotNumber)}
          >
            Question {slot.slotNumber}: <MathText text={slot.title} inline />
          </button>
        ))}
      </div>

      {/* Quick Summary Matrix when viewing All */}
      {activeSlot === 'all' && (
        <div className="data-table-wrap" style={{ marginBottom: '1.5rem' }}>
          <div style={{ padding: '0.75rem 0.95rem', borderBottom: '1px solid var(--border)', background: 'var(--surface-subtle)' }}>
            <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>At-a-Glance: The 4-Slot Midterm Pattern</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Click any question row to jump directly to its likely variants and proof boilerplates.
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Slot</th>
                <th>Topic & Chapters</th>
                <th>Frequency</th>
                <th>Primary Proof Boilerplate</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {slots.map((slot) => (
                <tr key={slot.id}>
                  <td>
                    <span className="pill pill-purple">Question {slot.slotNumber}</span>
                  </td>
                  <td>
                    <div style={{ fontWeight: 700 }}>
                      <MathText text={slot.title} inline />
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                      Chapters {slot.chapters.join(', ')}
                    </div>
                  </td>
                  <td>{slot.frequency}</td>
                  <td>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                      {slot.boilerplates.map((bp) => (
                        <span key={bp.id} className="pill pill-blue">
                          <MathText text={bp.title.replace(/^Boilerplate [A-Z]:\s*/, '')} inline />
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <button className="btn btn-sm btn-primary" onClick={() => setActiveSlot(slot.slotNumber)}>
                      Inspect Q{slot.slotNumber} <ArrowRight size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Detailed Slot Sections */}
      {visibleSlots.map((slot) => (
        <section key={slot.id} id={slot.id} style={{ marginBottom: '2.4rem' }}>
          <div
            className="card"
            style={{
              marginBottom: '1rem',
              borderLeftWidth: 4,
              borderLeftColor: 'var(--accent)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem', marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
                <span className="pill pill-purple" style={{ fontSize: '0.78rem' }}>
                  Question {slot.slotNumber}
                </span>
                {slot.chapters.map((cid) => (
                  <button
                    key={cid}
                    className="pill pill-blue"
                    style={{ cursor: 'pointer' }}
                    onClick={() => onOpenChapter(cid)}
                  >
                    Ch. {cid}
                  </button>
                ))}
                <span className="pill pill-red">{slot.frequency}</span>
              </div>

              <button className="btn btn-sm" onClick={() => onPracticeTheme(slot.theme)}>
                <ClipboardList size={14} /> Practice All Q{slot.slotNumber} Exercises
              </button>
            </div>

            <h2 style={{ margin: '0 0 0.4rem', fontFamily: 'var(--font-serif)', fontSize: '1.4rem' }}>
              <MathText text={slot.title} inline />
            </h2>
            <div style={{ fontSize: '0.93rem', color: 'var(--text-muted)' }}>
              <MathText text={slot.overview} />
            </div>
          </div>

          {/* 1. Likely Exercise Archetypes */}
          <h3 style={{ margin: '1.1rem 0 0.6rem', fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Target size={17} color="var(--accent)" /> Likely Exercise Types for Question {slot.slotNumber}
          </h3>
          <div className="grid-2" style={{ marginBottom: '1.1rem' }}>
            {slot.likelyVariants.map((variant) => (
              <div key={variant.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                <h4 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 700 }}>
                  <MathText text={variant.title} inline />
                </h4>
                <div style={{ fontSize: '0.86rem' }}>
                  <strong style={{ color: 'var(--accent)' }}>How to spot it:</strong>{' '}
                  <MathText text={variant.recognitionCue} inline />
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  <strong style={{ color: 'var(--text)' }}>Core strategy:</strong>{' '}
                  <MathText text={variant.coreStrategy} inline />
                </div>
                {variant.exampleIds.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: 'auto', paddingTop: '0.35rem' }}>
                    {variant.exampleIds.map((exId) => {
                      const ex = exerciseMap.get(exId);
                      if (!ex) return null;
                      return (
                        <button
                          key={exId}
                          className="btn btn-sm"
                          onClick={() => onOpenExercise(exId)}
                          title={ex.title}
                        >
                          {ex.sourceLabel} <ArrowRight size={12} />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* 2. Exam-Ready Boilerplates */}
          <h3 style={{ margin: '1.1rem 0 0.6rem', fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <FileCode2 size={17} color="var(--prop-border)" /> Copy-Ready Proof Boilerplates (Q{slot.slotNumber})
          </h3>
          <div className="grid-2" style={{ marginBottom: '1.1rem' }}>
            {slot.boilerplates.map((bp) => (
              <div
                key={bp.id}
                id={bp.id}
                className="card"
                style={{
                  borderLeftWidth: 4,
                  borderLeftColor: 'var(--prop-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 700 }}>
                      <MathText text={bp.title} inline />
                    </h4>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                      <strong>When to use:</strong> <MathText text={bp.whenToUse} inline />
                    </div>
                  </div>
                  <button
                    className={`btn btn-sm ${copiedId === bp.id ? 'btn-success' : ''}`}
                    onClick={() => handleCopy(bp.id, bp.template)}
                    style={{ flexShrink: 0 }}
                  >
                    {copiedId === bp.id ? <Check size={13} /> : <Copy size={13} />}
                    {copiedId === bp.id ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                  {bp.theoremRefs.map((ref, idx) => (
                    <span key={idx} className="pill pill-teal">
                      <MathText text={ref} inline />
                    </span>
                  ))}
                </div>

                <div className="reveal-panel skeleton" style={{ marginTop: '0.2rem' }}>
                  <MathText text={bp.template} />
                </div>
              </div>
            ))}
          </div>

          {/* 3. Past Exam Appearances & Grader Checklist */}
          <div className="grid-2">
            <div className="card">
              <h4 style={{ margin: '0 0 0.55rem', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Sparkles size={15} color="var(--accent)" /> Past Exam Track Record (Click to Solve)
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {slot.occurrences.map((occ, idx) => (
                  <button
                    key={idx}
                    className="btn"
                    style={{ justifyContent: 'space-between', textAlign: 'left', width: '100%' }}
                    onClick={() => onOpenExercise(occ.exerciseId)}
                  >
                    <span>
                      <strong>{occ.examLabel}:</strong> <MathText text={occ.summary} inline />
                    </span>
                    <ArrowRight size={14} style={{ flexShrink: 0 }} />
                  </button>
                ))}
              </div>
            </div>

            <div className="card" style={{ background: 'var(--warn-bg)', borderColor: 'var(--warn-border)' }}>
              <h4 style={{ margin: '0 0 0.55rem', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--warn-border)' }}>
                <CheckSquare size={15} /> Grader Checklist (Don't Lose Easy Points)
              </h4>
              <ul className="md-list" style={{ margin: 0, fontSize: '0.88rem' }}>
                {slot.graderChecklist.map((item, idx) => (
                  <li key={idx}>
                    <MathText text={item} inline />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};
