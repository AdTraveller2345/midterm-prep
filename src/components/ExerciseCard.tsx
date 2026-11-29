import React, { useState } from 'react';
import {
  CheckCircle2,
  Flag,
  Lightbulb,
  FileCode2,
  BookCheck,
  AlertTriangle,
  PenLine,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Exercise, ExerciseSubpart } from '../types/content';
import { ExerciseState } from '../hooks/useStudyProgress';
import { MathText } from './MathText';

interface ExerciseCardProps {
  exercise: Exercise;
  status: ExerciseState;
  onStatusChange: (status: ExerciseState) => void;
  scratchpad: string;
  onScratchpadChange: (text: string) => void;
  hideSolutions?: boolean;
  defaultExpanded?: boolean;
}

const THEME_LABELS: Record<Exercise['theme'], string> = {
  'proof-methods': 'Proof Methods',
  'metrics-norms': 'Metrics & Norms',
  'sup-inf': 'Sup & Inf',
  'sequences-general': 'Metric Sequences',
  'real-sequences-limits': 'Real Limits',
  'divergence-quantifiers': 'Divergence & Quantifiers',
};

const SOURCE_LABELS: Record<Exercise['sourceType'], { label: string; cls: string }> = {
  'past-midterm': { label: 'Past Midterm', cls: 'pill-purple' },
  'practice-midterm': { label: 'Practice Midterm', cls: 'pill-blue' },
  'past-final': { label: 'Past Final/Retake', cls: 'pill-teal' },
  'lecture-notes': { label: 'Lecture Notes', cls: 'pill-amber' },
};

const SubpartReveal: React.FC<{
  subpart: ExerciseSubpart;
  hideSolutions?: boolean;
}> = ({ subpart, hideSolutions }) => {
  const [showHint, setShowHint] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  return (
    <div
      style={{
        marginTop: '0.85rem',
        paddingTop: '0.85rem',
        borderTop: '1px dashed var(--border-strong)',
      }}
    >
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'baseline' }}>
        <span className="pill pill-blue" style={{ flexShrink: 0 }}>
          Part ({subpart.label})
        </span>
        <div style={{ flex: 1 }}>
          <MathText text={subpart.prompt} />
        </div>
      </div>

      {!hideSolutions && (
        <>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.6rem' }}>
            <button
              className={`btn btn-sm ${showHint ? 'btn-warn' : ''}`}
              onClick={() => setShowHint((v) => !v)}
            >
              <Lightbulb size={13} />
              {showHint ? 'Hide Hint' : 'Hint'}
            </button>
            <button
              className={`btn btn-sm ${showSkeleton ? 'btn-active' : ''}`}
              onClick={() => setShowSkeleton((v) => !v)}
            >
              <FileCode2 size={13} />
              {showSkeleton ? 'Hide Skeleton' : 'Proof Skeleton'}
            </button>
            <button
              className={`btn btn-sm ${showSolution ? 'btn-success' : ''}`}
              onClick={() => setShowSolution((v) => !v)}
            >
              <BookCheck size={13} />
              {showSolution ? 'Hide Solution' : 'Full Solution'}
            </button>
          </div>

          {showHint && (
            <div className="reveal-panel hint">
              <strong style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Hint & Strategy
              </strong>
              <MathText text={subpart.hint} />
            </div>
          )}

          {showSkeleton && (
            <div className="reveal-panel skeleton">
              <strong style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Proof Skeleton (Boilerplate)
              </strong>
              <MathText text={subpart.skeleton} />
            </div>
          )}

          {showSolution && (
            <div className="reveal-panel solution">
              <strong style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Rigorous Solution
              </strong>
              <MathText text={subpart.solution} />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exercise,
  status,
  onStatusChange,
  scratchpad,
  onScratchpadChange,
  hideSolutions = false,
}) => {
  const [showHint, setShowHint] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [showScratchpad, setShowScratchpad] = useState(Boolean(scratchpad));
  const [showMeta, setShowMeta] = useState(false);

  const srcBadge = SOURCE_LABELS[exercise.sourceType];

  return (
    <article
      id={exercise.id}
      className={`exercise-card ${status === 'solved' ? 'solved' : status === 'flagged' ? 'flagged' : ''}`}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.6rem', marginBottom: '0.65rem' }}>
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.38rem', marginBottom: '0.35rem' }}>
            <span className={`pill ${srcBadge.cls}`}>{exercise.sourceLabel}</span>
            <span className="pill">Ch. {exercise.chapterIds.join(', ')}</span>
            <span className="pill">{THEME_LABELS[exercise.theme]}</span>
            <span
              className={`pill ${
                exercise.difficulty === 'challenging'
                  ? 'pill-red'
                  : exercise.difficulty === 'exam-standard'
                  ? 'pill-amber'
                  : 'pill-green'
              }`}
            >
              {exercise.difficulty}
            </span>
          </div>
          <h3 style={{ margin: 0, fontSize: '1.06rem', fontWeight: 700 }}>
            <MathText text={exercise.title} inline />
          </h3>
        </div>

        <div style={{ display: 'flex', gap: '0.35rem', flexShrink: 0 }}>
          <button
            className={`btn btn-sm ${status === 'solved' ? 'btn-success' : ''}`}
            onClick={() => onStatusChange(status === 'solved' ? 'todo' : 'solved')}
            title="Mark as solved"
          >
            <CheckCircle2 size={14} />
            {status === 'solved' ? 'Solved' : 'Mark Solved'}
          </button>
          <button
            className={`btn btn-sm ${status === 'flagged' ? 'btn-warn' : ''}`}
            onClick={() => onStatusChange(status === 'flagged' ? 'todo' : 'flagged')}
            title="Flag for review"
          >
            <Flag size={14} />
            {status === 'flagged' ? 'Flagged' : 'Flag'}
          </button>
        </div>
      </div>

      <div style={{ fontSize: '0.96rem', marginBottom: '0.75rem' }}>
        <MathText text={exercise.problem} />
      </div>

      {/* Multipart subparts */}
      {exercise.subparts && exercise.subparts.length > 0 ? (
        <div>
          {exercise.subparts.map((sp) => (
            <SubpartReveal key={sp.label} subpart={sp} hideSolutions={hideSolutions} />
          ))}
        </div>
      ) : (
        !hideSolutions && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.75rem' }}>
              {exercise.hint && (
                <button
                  className={`btn btn-sm ${showHint ? 'btn-warn' : ''}`}
                  onClick={() => setShowHint((v) => !v)}
                >
                  <Lightbulb size={13} />
                  {showHint ? 'Hide Hint' : 'Hint'}
                </button>
              )}
              {exercise.skeleton && (
                <button
                  className={`btn btn-sm ${showSkeleton ? 'btn-active' : ''}`}
                  onClick={() => setShowSkeleton((v) => !v)}
                >
                  <FileCode2 size={13} />
                  {showSkeleton ? 'Hide Skeleton' : 'Proof Skeleton'}
                </button>
              )}
              {exercise.solution && (
                <button
                  className={`btn btn-sm ${showSolution ? 'btn-success' : ''}`}
                  onClick={() => setShowSolution((v) => !v)}
                >
                  <BookCheck size={13} />
                  {showSolution ? 'Hide Solution' : 'Full Solution'}
                </button>
              )}
            </div>

            {showHint && exercise.hint && (
              <div className="reveal-panel hint">
                <strong style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Hint & Strategy
                </strong>
                <MathText text={exercise.hint} />
              </div>
            )}

            {showSkeleton && exercise.skeleton && (
              <div className="reveal-panel skeleton">
                <strong style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Proof Skeleton (Boilerplate)
                </strong>
                <MathText text={exercise.skeleton} />
              </div>
            )}

            {showSolution && exercise.solution && (
              <div className="reveal-panel solution">
                <strong style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Rigorous Solution
                </strong>
                <MathText text={exercise.solution} />
              </div>
            )}
          </>
        )
      )}

      {/* Footer tools: Scratchpad & Theorems/Mistakes */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.5rem',
          marginTop: '0.85rem',
          paddingTop: '0.65rem',
          borderTop: '1px solid var(--border)',
        }}
      >
        <button
          className={`btn btn-ghost btn-sm ${showScratchpad ? 'btn-active' : ''}`}
          onClick={() => setShowScratchpad((v) => !v)}
        >
          <PenLine size={13} />
          {showScratchpad ? 'Hide Scratchpad' : 'My Scratchpad'}
        </button>

        {!hideSolutions && (exercise.theoremsUsed.length > 0 || exercise.commonMistakes.length > 0) && (
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setShowMeta((v) => !v)}
          >
            {showMeta ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            Theorems & Common Mistakes ({exercise.theoremsUsed.length})
          </button>
        )}
      </div>

      {showScratchpad && (
        <textarea
          className="scratchpad"
          placeholder="Outline your proof here: Let ... Choose ... Show witness is in domain ..."
          value={scratchpad}
          onChange={(e) => onScratchpadChange(e.target.value)}
        />
      )}

      {showMeta && !hideSolutions && (
        <div className="reveal-panel" style={{ marginTop: '0.65rem', fontSize: '0.86rem' }}>
          {exercise.theoremsUsed.length > 0 && (
            <div style={{ marginBottom: exercise.commonMistakes.length > 0 ? '0.65rem' : 0 }}>
              <div style={{ fontWeight: 700, marginBottom: '0.3rem', fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                Key Theorems & Definitions Used
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {exercise.theoremsUsed.map((t, i) => (
                  <span key={i} className="pill pill-blue">
                    <MathText text={t} inline />
                  </span>
                ))}
              </div>
            </div>
          )}

          {exercise.commonMistakes.length > 0 && (
            <div>
              <div style={{ fontWeight: 700, marginBottom: '0.25rem', fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--warn-border)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <AlertTriangle size={13} /> Common Exam Mistakes
              </div>
              <ul className="md-list" style={{ marginBottom: 0 }}>
                {exercise.commonMistakes.map((m, i) => (
                  <li key={i}>
                    <MathText text={m} inline />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </article>
  );
};
