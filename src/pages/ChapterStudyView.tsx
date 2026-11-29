import React, { useState, useEffect } from 'react';
import {
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Code2,
  RotateCcw,
} from 'lucide-react';
import { ChapterContent, ChapterId, MathItem, MathItemKind } from '../types/content';
import { ItemConfidence, StudyProgress } from '../hooks/useStudyProgress';
import { MathText } from '../components/MathText';

interface ChapterStudyViewProps {
  chapters: ChapterContent[];
  chapterId: ChapterId;
  onSelectChapter: (id: ChapterId) => void;
  progress: StudyProgress;
  onSetConfidence: (itemId: string, c: ItemConfidence | null) => void;
  onToggleSectionReviewed: (sectionId: string) => void;
  onPracticeChapter: (chapterId: ChapterId) => void;
  highlightItemId?: string | null;
}

const KIND_BADGES: Record<MathItemKind, { label: string; cls: string }> = {
  definition: { label: 'Definition', cls: 'pill-blue' },
  axiom: { label: 'Axiom', cls: 'pill-blue' },
  theorem: { label: 'Theorem', cls: 'pill-purple' },
  proposition: { label: 'Proposition', cls: 'pill-teal' },
  lemma: { label: 'Lemma', cls: 'pill-purple' },
  corollary: { label: 'Corollary', cls: 'pill-purple' },
  remark: { label: 'Remark', cls: 'pill-amber' },
  example: { label: 'Example', cls: 'pill-amber' },
  template: { label: 'Proof Template', cls: 'pill-teal' },
};

const MathItemCard: React.FC<{
  item: MathItem;
  recallMode: boolean;
  confidence?: ItemConfidence;
  onSetConfidence: (c: ItemConfidence | null) => void;
}> = ({ item, recallMode, confidence, onSetConfidence }) => {
  const [revealed, setRevealed] = useState(false);
  const [showProof, setShowProof] = useState(false);
  const [showWaterproof, setShowWaterproof] = useState(false);

  useEffect(() => {
    setRevealed(false);
  }, [recallMode]);

  const isBlurred = recallMode && !revealed;
  const badge = KIND_BADGES[item.kind];

  return (
    <div id={item.id} className={`math-item-card kind-${item.kind}`}>
      <div className="math-item-header">
        <div className="math-item-heading">
          <span className={`pill ${badge.cls}`}>{badge.label}</span>
          <span className="math-item-num">{item.number}</span>
          <span className="math-item-title">
            <MathText text={item.title} inline />
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
          {item.examFrequency === 'high' && <span className="pill pill-red">High Exam Yield</span>}
          <button
            className={`btn btn-sm ${confidence === 'mastered' ? 'btn-success' : ''}`}
            onClick={() => onSetConfidence(confidence === 'mastered' ? null : 'mastered')}
            title="Mark as memorized / mastered"
          >
            <CheckCircle2 size={13} />
            {confidence === 'mastered' ? 'Mastered' : 'Master'}
          </button>
          <button
            className={`btn btn-sm ${confidence === 'review' ? 'btn-warn' : ''}`}
            onClick={() => onSetConfidence(confidence === 'review' ? null : 'review')}
            title="Mark for review"
          >
            <RotateCcw size={13} />
            {confidence === 'review' ? 'Needs Review' : 'Review'}
          </button>
        </div>
      </div>

      {isBlurred && (
        <div className="recall-overlay-hint" onClick={() => setRevealed(true)}>
          <Eye size={14} /> Try recalling the exact statement from memory, then click to reveal
        </div>
      )}

      <div
        className={isBlurred ? 'recall-blurred' : ''}
        onClick={isBlurred ? () => setRevealed(true) : undefined}
      >
        <MathText text={item.statement} />
      </div>

      {!isBlurred && (
        <>
          <div className="intuition-box">
            <strong>Intuition:</strong> <MathText text={item.intuition} inline />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.6rem' }}>
            {item.proofOutline && (
              <button
                className={`btn btn-sm ${showProof ? 'btn-success' : ''}`}
                onClick={() => setShowProof((v) => !v)}
              >
                {showProof ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                {showProof ? 'Hide Proof Walkthrough' : 'Proof Walkthrough'}
              </button>
            )}
            {item.waterproofSyntax && (
              <button
                className={`btn btn-sm ${showWaterproof ? 'btn-active' : ''}`}
                onClick={() => setShowWaterproof((v) => !v)}
              >
                <Code2 size={13} />
                {showWaterproof ? 'Hide Waterproof (.mv)' : 'Waterproof (.mv) Syntax'}
              </button>
            )}
          </div>

          {showProof && item.proofOutline && (
            <div className="proof-box">
              <strong style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'block', marginBottom: '0.35rem' }}>
                Proof / Key Idea
              </strong>
              <MathText text={item.proofOutline} />
            </div>
          )}

          {showWaterproof && item.waterproofSyntax && (
            <pre className="code-block" style={{ marginTop: '0.6rem' }}>
              <code>{item.waterproofSyntax}</code>
            </pre>
          )}
        </>
      )}
    </div>
  );
};

export const ChapterStudyView: React.FC<ChapterStudyViewProps> = ({
  chapters,
  chapterId,
  onSelectChapter,
  progress,
  onSetConfidence,
  onToggleSectionReviewed,
  onPracticeChapter,
  highlightItemId,
}) => {
  const chapter = chapters.find((c) => c.id === chapterId) ?? chapters[0];
  const [recallMode, setRecallMode] = useState(false);
  const [kindFilter, setKindFilter] = useState<'all' | 'defs' | 'theorems' | 'high'>('all');

  useEffect(() => {
    if (highlightItemId) {
      setTimeout(() => {
        const el = document.getElementById(highlightItemId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }
  }, [highlightItemId, chapterId]);

  const filterItem = (item: MathItem) => {
    if (kindFilter === 'defs') return item.kind === 'definition' || item.kind === 'axiom' || item.kind === 'template';
    if (kindFilter === 'theorems')
      return item.kind === 'theorem' || item.kind === 'proposition' || item.kind === 'lemma' || item.kind === 'corollary';
    if (kindFilter === 'high') return item.examFrequency === 'high';
    return true;
  };

  return (
    <div>
      {/* Chapter switcher bar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
        {chapters.map((c) => (
          <button
            key={c.id}
            className={`btn btn-sm ${c.id === chapter.id ? 'btn-primary' : ''}`}
            onClick={() => onSelectChapter(c.id)}
          >
            Ch. {c.number}: {c.title}
          </button>
        ))}
      </div>

      <header className="page-header">
        <div>
          <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center', marginBottom: '0.35rem' }}>
            <span className="pill pill-blue">Chapter {chapter.number}</span>
            <span className="pill">{chapter.sourceFile}</span>
            <span className="pill pill-purple">{chapter.examWeight} Yield</span>
          </div>
          <h1 className="page-title">{chapter.title}</h1>
          <p className="page-subtitle">
            <MathText text={chapter.overview} inline />
          </p>
        </div>

        <div className="header-actions">
          <button
            className={`btn ${recallMode ? 'btn-primary' : ''}`}
            onClick={() => setRecallMode((v) => !v)}
          >
            {recallMode ? <EyeOff size={15} /> : <Eye size={15} />}
            {recallMode ? 'Recall Mode: ON' : 'Memory Recall Mode'}
          </button>
          <button className="btn" onClick={() => onPracticeChapter(chapter.id)}>
            <ClipboardList size={15} /> Practice Ch. {chapter.number}
          </button>
        </div>
      </header>

      <div className="chapter-layout">
        {/* Sticky TOC */}
        <aside className="chapter-toc">
          <div className="toc-title">Sections in Ch. {chapter.number}</div>
          {chapter.sections.map((sec) => {
            const done = Boolean(progress.reviewedSections[sec.id]);
            return (
              <a key={sec.id} href={`#${sec.id}`} className="toc-link">
                <span style={{ color: done ? 'var(--success)' : 'var(--accent)', fontWeight: 700 }}>
                  {done ? '✓' : `§${sec.number}`}
                </span>
                <span>
                  <MathText text={sec.title} inline />
                </span>
              </a>
            );
          })}
          {chapter.commonPitfalls.length > 0 && (
            <a href="#chapter-pitfalls" className="toc-link" style={{ marginTop: '0.35rem', color: 'var(--warn-border)' }}>
              <span>⚠</span>
              <span>Common Exam Pitfalls</span>
            </a>
          )}
        </aside>

        {/* Main Chapter Content */}
        <div>
          {/* Key Takeaways */}
          <div className="card" style={{ marginBottom: '1.25rem' }}>
            <h3 style={{ margin: '0 0 0.5rem', fontSize: '0.96rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--accent)' }}>
              Chapter {chapter.number} Key Takeaways
            </h3>
            <ul className="md-list" style={{ marginBottom: 0 }}>
              {chapter.keyTakeaways.map((kt, idx) => (
                <li key={idx}>
                  <MathText text={kt} inline />
                </li>
              ))}
            </ul>
          </div>

          {/* Filter pills */}
          <div className="filter-bar">
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Filter items:</span>
            {(
              [
                ['all', 'All Items'],
                ['defs', 'Definitions, Axioms & Templates'],
                ['theorems', 'Theorems, Props & Lemmas'],
                ['high', 'High Exam Frequency'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                className={`btn btn-sm ${kindFilter === key ? 'btn-active' : ''}`}
                onClick={() => setKindFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Sections */}
          {chapter.sections.map((sec) => {
            const visibleItems = sec.items.filter(filterItem);
            const reviewed = Boolean(progress.reviewedSections[sec.id]);

            return (
              <section key={sec.id} id={sec.id} style={{ marginBottom: '2rem', scrollMarginTop: '1.25rem' }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    marginBottom: '0.7rem',
                    paddingBottom: '0.45rem',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <h2 style={{ margin: 0, fontSize: '1.25rem', fontFamily: 'var(--font-serif)' }}>
                    §{sec.number} <MathText text={sec.title} inline />
                  </h2>
                  <button
                    className={`btn btn-sm ${reviewed ? 'btn-success' : ''}`}
                    onClick={() => onToggleSectionReviewed(sec.id)}
                  >
                    <CheckCircle2 size={13} />
                    {reviewed ? 'Section Reviewed' : 'Mark Reviewed'}
                  </button>
                </div>

                {sec.summary.length > 0 && (
                  <div className="card" style={{ marginBottom: '0.9rem', padding: '0.85rem 1.1rem', background: 'var(--surface-subtle)' }}>
                    <ul className="md-list" style={{ margin: 0 }}>
                      {sec.summary.map((bullet, idx) => (
                        <li key={idx}>
                          <MathText text={bullet} inline />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {visibleItems.map((item) => (
                  <MathItemCard
                    key={item.id}
                    item={item}
                    recallMode={recallMode}
                    confidence={progress.itemConfidence[item.id]}
                    onSetConfidence={(c) => onSetConfidence(item.id, c)}
                  />
                ))}
              </section>
            );
          })}

          {/* Common Pitfalls */}
          {chapter.commonPitfalls.length > 0 && (
            <section id="chapter-pitfalls" style={{ marginTop: '2rem', scrollMarginTop: '1.25rem' }}>
              <h2 style={{ margin: '0 0 0.8rem', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--warn-border)' }}>
                <AlertTriangle size={18} /> Common Exam Pitfalls — Chapter {chapter.number}
              </h2>
              {chapter.commonPitfalls.map((p, idx) => (
                <div key={idx} className="pitfall-card">
                  <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>
                    <MathText text={p.title} inline />
                  </div>
                  <div style={{ fontSize: '0.9rem', marginBottom: '0.3rem' }}>
                    <strong>Trap:</strong> <MathText text={p.mistake} inline />
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--success)' }}>
                    <strong>Fix:</strong> <MathText text={p.fix} inline />
                  </div>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
