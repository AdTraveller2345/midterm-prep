import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, X, BookOpen, FileText, ClipboardList, Target } from 'lucide-react';
import { ChapterContent, CheatsheetTab, Exercise, MidtermSlotBlueprint } from '../types/content';
import { MathText } from './MathText';

export interface SearchHit {
  id: string;
  kind: 'math-item' | 'exercise' | 'cheatsheet' | 'blueprint';
  title: string;
  subtitle: string;
  snippet: string;
  chapterId?: number;
  targetId: string;
  cheatsheetTabId?: CheatsheetTab['id'];
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  chapters: ChapterContent[];
  exercises: Exercise[];
  cheatsheetTabs: CheatsheetTab[];
  blueprintSlots: MidtermSlotBlueprint[];
  onSelect: (hit: SearchHit) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  chapters,
  exercises,
  cheatsheetTabs,
  blueprintSlots,
  onSelect,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const index = useMemo(() => {
    const hits: (SearchHit & { haystack: string })[] = [];

    for (const ch of chapters) {
      for (const sec of ch.sections) {
        for (const item of sec.items) {
          hits.push({
            id: `hit-${item.id}`,
            kind: 'math-item',
            title: `${item.number}: ${item.title}`,
            subtitle: `Ch. ${ch.number} — §${sec.number} ${sec.title}`,
            snippet: item.intuition.slice(0, 120),
            chapterId: ch.id,
            targetId: item.id,
            haystack: `${item.number} ${item.title} ${item.statement} ${item.intuition} ${item.tags.join(' ')} ${sec.title}`.toLowerCase(),
          });
        }
      }
    }

    for (const ex of exercises) {
      hits.push({
        id: `hit-ex-${ex.id}`,
        kind: 'exercise',
        title: `${ex.sourceLabel} — ${ex.title}`,
        subtitle: `Chapter ${ex.chapterIds.join(', ')} • ${ex.theme}`,
        snippet: ex.problem.replace(/\$/g, '').slice(0, 120),
        chapterId: ex.primaryChapter,
        targetId: ex.id,
        haystack: `${ex.sourceLabel} ${ex.title} ${ex.problem} ${ex.theoremsUsed.join(' ')} ${ex.theme}`.toLowerCase(),
      });
    }

    for (const tab of cheatsheetTabs) {
      for (const card of tab.cards ?? []) {
        hits.push({
          id: `hit-cs-${card.id}`,
          kind: 'cheatsheet',
          title: card.title,
          subtitle: `Cheatsheet • ${tab.label}`,
          snippet: card.content.replace(/\$/g, '').slice(0, 110),
          targetId: card.id,
          cheatsheetTabId: tab.id,
          haystack: `${card.title} ${card.content} ${card.chapterRef ?? ''} ${tab.label}`.toLowerCase(),
        });
      }
      for (const tree of tab.decisionTrees ?? []) {
        hits.push({
          id: `hit-dt-${tree.id}`,
          kind: 'cheatsheet',
          title: tree.title,
          subtitle: `Decision Tree • ${tab.label}`,
          snippet: tree.goal.slice(0, 110),
          targetId: tree.id,
          cheatsheetTabId: tab.id,
          haystack: `${tree.title} ${tree.goal} ${tree.steps.map((s) => s.condition + ' ' + s.action).join(' ')}`.toLowerCase(),
        });
      }
    }

    for (const slot of blueprintSlots) {
      for (const bp of slot.boilerplates) {
        hits.push({
          id: `hit-bp-${bp.id}`,
          kind: 'blueprint',
          title: bp.title,
          subtitle: `Blueprint • Question ${slot.slotNumber}`,
          snippet: bp.whenToUse.replace(/\$/g, '').slice(0, 110),
          targetId: bp.id,
          haystack: `question ${slot.slotNumber} q${slot.slotNumber} blueprint ${slot.title} ${bp.title} ${bp.whenToUse} ${bp.template}`.toLowerCase(),
        });
      }
    }

    return hits;
  }, [chapters, exercises, cheatsheetTabs, blueprintSlots]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 14);
    const terms = q.split(/\s+/).filter(Boolean);
    return index
      .filter((entry) => terms.every((t) => entry.haystack.includes(t)))
      .slice(0, 25);
  }, [query, index]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', paddingRight: '0.8rem', borderBottom: '1px solid var(--border)' }}>
          <Search size={18} style={{ marginLeft: '1rem', color: 'var(--text-faint)' }} />
          <input
            ref={inputRef}
            className="modal-search-input"
            style={{ borderBottom: 'none' }}
            placeholder="Search theorems (e.g. 6.3.1), definitions, Archimedean, squeeze, Midterm 2023..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close search">
            <X size={16} />
          </button>
        </div>

        <div className="modal-results">
          {results.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              No matches found for "{query}".
            </div>
          ) : (
            results.map((hit) => (
              <button
                key={hit.id}
                className="search-result-item"
                onClick={() => {
                  onSelect(hit);
                  onClose();
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  {hit.kind === 'math-item' && <BookOpen size={14} color="var(--accent)" />}
                  {hit.kind === 'exercise' && <ClipboardList size={14} color="var(--prop-border)" />}
                  {hit.kind === 'cheatsheet' && <FileText size={14} color="var(--thm-border)" />}
                  {hit.kind === 'blueprint' && <Target size={14} color="var(--warn-border)" />}
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                    <MathText text={hit.title} inline />
                  </span>
                  <span className="pill" style={{ marginLeft: 'auto' }}>{hit.subtitle}</span>
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', paddingLeft: '1.3rem' }}>
                  {hit.snippet}...
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
