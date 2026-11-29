import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Shuffle, RotateCcw, CheckCircle2, AlertCircle, HelpCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { ChapterContent, MathItem } from '../types/content';
import { ItemConfidence, StudyProgress } from '../hooks/useStudyProgress';
import { MathText } from '../components/MathText';

interface FlashcardsViewProps {
  chapters: ChapterContent[];
  progress: StudyProgress;
  onSetConfidence: (itemId: string, c: ItemConfidence | null) => void;
}

interface FlashcardEntry {
  chapterNum: number;
  chapterTitle: string;
  sectionNum: string;
  item: MathItem;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  chapters,
  progress,
  onSetConfidence,
}) => {
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [deckMode, setDeckMode] = useState<'all' | 'unmastered' | 'high-yield'>('all');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const allEntries = useMemo<FlashcardEntry[]>(() => {
    const list: FlashcardEntry[] = [];
    for (const ch of chapters) {
      for (const sec of ch.sections) {
        for (const item of sec.items) {
          if (item.kind === 'example' || item.kind === 'remark') continue;
          list.push({
            chapterNum: ch.number,
            chapterTitle: ch.title,
            sectionNum: sec.number,
            item,
          });
        }
      }
    }
    return list;
  }, [chapters]);

  const deck = useMemo(() => {
    let filtered = allEntries.filter((e) => {
      if (chapterFilter !== 'all' && e.chapterNum !== Number(chapterFilter)) return false;
      if (deckMode === 'unmastered' && progress.itemConfidence[e.item.id] === 'mastered') return false;
      if (deckMode === 'high-yield' && e.item.examFrequency !== 'high') return false;
      return true;
    });

    if (shuffleSeed > 0) {
      filtered = [...filtered];
      let s = shuffleSeed;
      for (let i = filtered.length - 1; i > 0; i--) {
        s = (s * 1664525 + 1013904223) % 4294967296;
        const j = s % (i + 1);
        [filtered[i], filtered[j]] = [filtered[j], filtered[i]];
      }
    }
    return filtered;
  }, [allEntries, chapterFilter, deckMode, shuffleSeed, progress.itemConfidence]);

  const safeIndex = Math.min(index, Math.max(deck.length - 1, 0));
  const current = deck[safeIndex];

  const goNext = useCallback(() => {
    setFlipped(false);
    setIndex((i) => (deck.length > 0 ? (i + 1) % deck.length : 0));
  }, [deck.length]);

  const goPrev = useCallback(() => {
    setFlipped(false);
    setIndex((i) => (deck.length > 0 ? (i - 1 + deck.length) % deck.length : 0));
  }, [deck.length]);

  const rateCurrent = useCallback(
    (conf: ItemConfidence) => {
      if (!current) return;
      onSetConfidence(current.item.id, conf);
      goNext();
    },
    [current, onSetConfidence, goNext]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((v) => !v);
      } else if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (flipped && e.key === '1') {
        rateCurrent('review');
      } else if (flipped && e.key === '2') {
        rateCurrent('hard');
      } else if (flipped && e.key === '3') {
        rateCurrent('mastered');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [flipped, goNext, goPrev, rateCurrent]);

  const masteredInAll = allEntries.filter((e) => progress.itemConfidence[e.item.id] === 'mastered').length;

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Definition & Theorem Flashcards</h1>
          <p className="page-subtitle">
            Practice recalling exact formal definitions, axioms, propositions, and theorems from Chapters 1–6.
            Shortcuts: <span className="kbd">Space</span> flip • <span className="kbd">1</span> Review •{' '}
            <span className="kbd">2</span> Hard • <span className="kbd">3</span> Mastered
          </p>
        </div>
        <div className="pill pill-green" style={{ padding: '0.35rem 0.75rem', fontSize: '0.84rem' }}>
          {masteredInAll} / {allEntries.length} Mastered
        </div>
      </header>

      <div className="filter-bar">
        <select
          className="filter-select"
          value={chapterFilter}
          onChange={(e) => {
            setChapterFilter(e.target.value);
            setIndex(0);
            setFlipped(false);
          }}
        >
          <option value="all">All Chapters (1–6)</option>
          {chapters.map((c) => (
            <option key={c.id} value={c.id}>
              Ch. {c.number}: {c.title}
            </option>
          ))}
        </select>

        <button
          className={`btn btn-sm ${deckMode === 'all' ? 'btn-active' : ''}`}
          onClick={() => {
            setDeckMode('all');
            setIndex(0);
            setFlipped(false);
          }}
        >
          All Cards
        </button>
        <button
          className={`btn btn-sm ${deckMode === 'unmastered' ? 'btn-active' : ''}`}
          onClick={() => {
            setDeckMode('unmastered');
            setIndex(0);
            setFlipped(false);
          }}
        >
          Needs Practice
        </button>
        <button
          className={`btn btn-sm ${deckMode === 'high-yield' ? 'btn-active' : ''}`}
          onClick={() => {
            setDeckMode('high-yield');
            setIndex(0);
            setFlipped(false);
          }}
        >
          High Exam Yield
        </button>

        <button
          className="btn btn-sm"
          onClick={() => {
            setShuffleSeed((s) => s + 1);
            setIndex(0);
            setFlipped(false);
          }}
        >
          <Shuffle size={13} /> Shuffle
        </button>
      </div>

      {!current ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <h3 style={{ marginTop: 0 }}>Deck Complete!</h3>
          <p style={{ color: 'var(--text-muted)' }}>No remaining cards match this filter.</p>
          <button
            className="btn btn-primary"
            onClick={() => {
              setDeckMode('all');
              setChapterFilter('all');
              setIndex(0);
            }}
          >
            <RotateCcw size={14} /> Show All Cards
          </button>
        </div>
      ) : (
        <div className="flashcard-stage">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            <span>
              Card <strong>{safeIndex + 1}</strong> of <strong>{deck.length}</strong>
            </span>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <button className="btn btn-sm" onClick={goPrev} aria-label="Previous card">
                <ChevronLeft size={14} /> Prev
              </button>
              <button className="btn btn-sm" onClick={goNext} aria-label="Next card">
                Next <ChevronRight size={14} />
              </button>
            </div>
          </div>

          <div className="flashcard-card">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span className="pill pill-blue">Ch. {current.chapterNum} (§{current.sectionNum})</span>
                  <span className="pill pill-purple">{current.item.kind}</span>
                  {current.item.examFrequency === 'high' && <span className="pill pill-red">High Yield</span>}
                </div>
                {progress.itemConfidence[current.item.id] && (
                  <span
                    className={`pill ${
                      progress.itemConfidence[current.item.id] === 'mastered'
                        ? 'pill-green'
                        : progress.itemConfidence[current.item.id] === 'hard'
                        ? 'pill-amber'
                        : 'pill-red'
                    }`}
                  >
                    Status: {progress.itemConfidence[current.item.id]}
                  </span>
                )}
              </div>

              <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '0.35rem' }}>
                  {current.item.number}
                </div>
                <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>
                  <MathText text={current.item.title} inline />
                </h2>
                {!flipped && (
                  <p style={{ color: 'var(--text-muted)', marginTop: '1rem', fontSize: '0.9rem' }}>
                    Write down or recite the exact formal statement (quantifiers, assumptions, and conclusion),
                    then reveal to check yourself.
                  </p>
                )}
              </div>

              {flipped && (
                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                  <MathText text={current.item.statement} />
                  <div className="intuition-box">
                    <strong>Intuition:</strong> <MathText text={current.item.intuition} inline />
                  </div>
                </div>
              )}
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              {!flipped ? (
                <button className="btn btn-primary" style={{ minWidth: 210, justifyContent: 'center' }} onClick={() => setFlipped(true)}>
                  Reveal Statement (Space)
                </button>
              ) : (
                <>
                  <button className="btn btn-warn" onClick={() => rateCurrent('review')}>
                    <AlertCircle size={14} /> Again / Review (1)
                  </button>
                  <button className="btn" onClick={() => rateCurrent('hard')}>
                    <HelpCircle size={14} /> Hard (2)
                  </button>
                  <button className="btn btn-success" onClick={() => rateCurrent('mastered')}>
                    <CheckCircle2 size={14} /> Mastered (3)
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
