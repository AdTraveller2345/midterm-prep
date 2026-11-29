import React, { useState, useMemo } from 'react';
import { Printer, Search, Compass } from 'lucide-react';
import { CheatsheetTab } from '../types/content';
import { MathText } from '../components/MathText';

interface CheatsheetViewProps {
  tabs: CheatsheetTab[];
  initialTabId?: CheatsheetTab['id'];
}

export const CheatsheetView: React.FC<CheatsheetViewProps> = ({ tabs, initialTabId }) => {
  const [activeTabId, setActiveTabId] = useState<CheatsheetTab['id']>(initialTabId ?? tabs[0]?.id ?? 'proofs');
  const [query, setQuery] = useState('');
  const [printAll, setPrintAll] = useState(false);

  const activeTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];

  const tabsToRender = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = printAll || q ? tabs : activeTab ? [activeTab] : [];
    if (!q) return list;

    return list
      .map((tab) => ({
        ...tab,
        cards: tab.cards?.filter((c) => `${c.title} ${c.content} ${c.chapterRef ?? ''}`.toLowerCase().includes(q)),
        tables: tab.tables?.filter((t) =>
          `${t.title} ${t.description ?? ''} ${t.headers.join(' ')} ${t.rows.flat().join(' ')}`.toLowerCase().includes(q)
        ),
        decisionTrees: tab.decisionTrees?.filter((d) =>
          `${d.title} ${d.goal} ${d.steps.map((s) => s.condition + ' ' + s.action).join(' ')}`.toLowerCase().includes(q)
        ),
      }))
      .filter(
        (tab) =>
          (tab.cards && tab.cards.length > 0) ||
          (tab.tables && tab.tables.length > 0) ||
          (tab.decisionTrees && tab.decisionTrees.length > 0)
      );
  }, [tabs, activeTab, query, printAll]);

  const handlePrint = (allTabs: boolean) => {
    setPrintAll(allTabs);
    setTimeout(() => {
      window.print();
    }, 80);
  };

  return (
    <div>
      <header className="page-header">
        <div>
          <h1 className="page-title">Midterm Cheatsheet & Decision Hub</h1>
          <p className="page-subtitle">
            Condensed reference for Chapters 1–6: quantifier rules, proof boilerplates, axioms,
            standard limits with exact lecture-note citations, and step-by-step exam strategies.
          </p>
        </div>
        <div className="header-actions no-print">
          <button className="btn" onClick={() => handlePrint(false)}>
            <Printer size={15} /> Print Current Tab
          </button>
          <button className="btn btn-primary" onClick={() => handlePrint(true)}>
            <Printer size={15} /> Print Full Cheatsheet (PDF)
          </button>
        </div>
      </header>

      <div className="filter-bar no-print">
        <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: 420 }}>
          <Search
            size={15}
            style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)' }}
          />
          <input
            className="filter-input"
            style={{ width: '100%', paddingLeft: '2rem' }}
            placeholder="Filter cheatsheet (e.g. Bernoulli, Squeeze, sup, triangle)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        {printAll && (
          <button className="btn btn-sm btn-active" onClick={() => setPrintAll(false)}>
            Showing All Tabs (Click to return to single tab)
          </button>
        )}
      </div>

      {!query && !printAll && (
        <div className="tabs no-print">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-btn ${tab.id === activeTab?.id ? 'active' : ''}`}
              onClick={() => setActiveTabId(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {tabsToRender.map((tab) => (
        <section key={tab.id} style={{ marginBottom: '2rem' }}>
          <div style={{ marginBottom: '0.85rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.25rem', fontFamily: 'var(--font-serif)' }}>{tab.label}</h2>
            <p style={{ margin: '0.2rem 0 0', fontSize: '0.87rem', color: 'var(--text-muted)' }}>{tab.subtitle}</p>
          </div>

          {/* Tables */}
          {tab.tables?.map((tbl) => (
            <div key={tbl.id} className="data-table-wrap">
              <div style={{ padding: '0.75rem 0.95rem', borderBottom: '1px solid var(--border)', background: 'var(--surface-subtle)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                  <MathText text={tbl.title} inline />
                </div>
                {tbl.description && (
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    <MathText text={tbl.description} inline />
                  </div>
                )}
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    {tbl.headers.map((h, i) => (
                      <th key={i}>
                        <MathText text={h} inline />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tbl.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx}>
                          <MathText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}

          {/* Cards */}
          {tab.cards && tab.cards.length > 0 && (
            <div className="grid-2 print-grid" style={{ marginBottom: '1.15rem' }}>
              {tab.cards.map((card) => (
                <div key={card.id} id={card.id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.55rem' }}>
                    <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>
                      <MathText text={card.title} inline />
                    </h3>
                    <div style={{ display: 'flex', gap: '0.3rem', flexShrink: 0 }}>
                      {card.chapterRef && <span className="pill pill-blue">{card.chapterRef}</span>}
                      {card.badge && <span className="pill pill-purple">{card.badge}</span>}
                    </div>
                  </div>
                  <div style={{ fontSize: '0.9rem' }}>
                    <MathText text={card.content} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Decision Trees */}
          {tab.decisionTrees?.map((tree) => (
            <div key={tree.id} id={tree.id} className="card" style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                <Compass size={18} color="var(--accent)" />
                <h3 style={{ margin: 0, fontSize: '1.08rem', fontFamily: 'var(--font-serif)' }}>
                  <MathText text={tree.title} inline />
                </h3>
              </div>
              <p style={{ margin: '0 0 0.8rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                <strong>Goal:</strong> <MathText text={tree.goal} inline />
              </p>

              {tree.steps.map((step, idx) => (
                <div key={idx} className="decision-step">
                  <div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.15rem' }}>
                      Case / Step {idx + 1}
                    </div>
                    <MathText text={step.condition} />
                  </div>
                  <div>
                    <MathText text={step.action} />
                    {step.tip && (
                      <div style={{ marginTop: '0.35rem', fontSize: '0.82rem', color: 'var(--warn-border)' }}>
                        <strong>Tip:</strong> <MathText text={step.tip} inline />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </section>
      ))}
    </div>
  );
};
