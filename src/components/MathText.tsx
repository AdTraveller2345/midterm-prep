import React, { useMemo } from 'react';
import katex from 'katex';
import { KATEX_MACROS } from '../utils/katexMacros';

interface MathTextProps {
  text: string;
  className?: string;
  inline?: boolean;
}

function renderKatex(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex.trim(), {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
      trust: false,
      macros: { ...KATEX_MACROS },
    });
  } catch {
    return `<span class="katex-error-fallback">${escapeHtml(tex)}</span>`;
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Replaces display math, inline math, and inline code with Private-Use-Area
 * placeholders, then runs HTML escaping + bold/italic formatting across the
 * full string so **bold $math$** and *italic $math$* work cleanly.
 */
function renderInlineWithMath(input: string): string {
  const placeholders: string[] = [];
  const makeHolder = (html: string) => {
    const idx = placeholders.length;
    placeholders.push(html);
    return `\uE000${idx}\uE001`;
  };

  let out = '';
  let i = 0;

  while (i < input.length) {
    // Escaped dollar \$
    if (input[i] === '\\' && input[i + 1] === '$') {
      out += '$';
      i += 2;
      continue;
    }

    // Display math $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        out += makeHolder(`<div class="math-display">${renderKatex(input.slice(i + 2, end), true)}</div>`);
        i = end + 2;
        continue;
      }
    }

    // Inline math $...$
    if (input[i] === '$') {
      let j = i + 1;
      let found = -1;
      while (j < input.length) {
        if (input[j] === '\\') {
          j += 2;
          continue;
        }
        if (input[j] === '$') {
          found = j;
          break;
        }
        j++;
      }
      if (found !== -1 && found > i + 1) {
        out += makeHolder(renderKatex(input.slice(i + 1, found), false));
        i = found + 1;
        continue;
      }
    }

    // Inline code `...`
    if (input[i] === '`') {
      const end = input.indexOf('`', i + 1);
      if (end !== -1) {
        out += makeHolder(`<code class="inline-code">${escapeHtml(input.slice(i + 1, end))}</code>`);
        i = end + 1;
        continue;
      }
    }

    out += input[i];
    i++;
  }

  let html = escapeHtml(out);
  // Bold **...** (may span inline math/code placeholders and nested *italic*)
  html = html.replace(/\*\*([^\n]+?)\*\*/g, '<strong>$1</strong>');
  // Italic *...* (avoid matching stray single '*' like '(*)' or multiplication '2*3')
  html = html.replace(/(^|[^*\w])\*([^\s*][^*\n]*?[^\s*]|[^\s*])\*(?!\*)/g, '$1<em>$2</em>');

  return html.replace(/\uE000(\d+)\uE001/g, (_m, idx) => placeholders[Number(idx)] ?? '');
}

/** Splits a Markdown table row on `|` only outside `$...$` math spans. */
function splitTableCells(row: string): string[] {
  const trimmed = row.trim().replace(/^\|/, '').replace(/\|$/, '');
  const cells: string[] = [];
  let cur = '';
  let inMath = false;
  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i];
    if (ch === '\\' && i + 1 < trimmed.length) {
      cur += ch + trimmed[i + 1];
      i++;
      continue;
    }
    if (ch === '$') {
      inMath = !inMath;
      cur += ch;
      continue;
    }
    if (ch === '|' && !inMath) {
      cells.push(cur.trim());
      cur = '';
      continue;
    }
    cur += ch;
  }
  cells.push(cur.trim());
  return cells;
}

function renderMarkdownMath(source: string, inline: boolean): string {
  if (!source) return '';
  if (inline) {
    return renderInlineWithMath(source);
  }

  // First extract fenced code blocks ```...``` and display math blocks $$...$$
  // so multi-line math or code blocks aren't broken by line splitting.
  const blocks: string[] = [];
  const placeholder = (idx: number) => `@@BLOCK_${idx}@@`;

  let working = source.replace(/```(\w*)\n([\s\S]*?)```/g, (_m, lang, code) => {
    const idx = blocks.length;
    const langClass = lang ? ` lang-${escapeHtml(lang)}` : '';
    blocks.push(`<pre class="code-block${langClass}"><code>${escapeHtml(code.trimEnd())}</code></pre>`);
    return `\n\n${placeholder(idx)}\n\n`;
  });

  working = working.replace(/\$\$([\s\S]*?)\$\$/g, (_m, tex) => {
    const idx = blocks.length;
    blocks.push(`<div class="math-display">${renderKatex(tex, true)}</div>`);
    return `\n\n${placeholder(idx)}\n\n`;
  });

  const lines = working.split('\n');
  const htmlParts: string[] = [];
  let inUl = false;
  let inOl = false;
  let paragraphLines: string[] = [];

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      const joined = paragraphLines.map((l) => renderInlineWithMath(l)).join('<br />');
      htmlParts.push(`<p>${joined}</p>`);
      paragraphLines = [];
    }
  };

  const closeLists = () => {
    if (inUl) {
      htmlParts.push('</ul>');
      inUl = false;
    }
    if (inOl) {
      htmlParts.push('</ol>');
      inOl = false;
    }
  };

  for (let idx = 0; idx < lines.length; idx++) {
    const rawLine = lines[idx];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      flushParagraph();
      closeLists();
      continue;
    }

    const blockMatch = trimmed.match(/^@@BLOCK_(\d+)@@$/);
    if (blockMatch) {
      flushParagraph();
      closeLists();
      htmlParts.push(blocks[Number(blockMatch[1])]);
      continue;
    }

    // Markdown table: header row followed by | --- | --- | separator row
    if (
      trimmed.startsWith('|') &&
      idx + 1 < lines.length &&
      /^\|(?:\s*:?-+:?\s*\|)+\s*$/.test(lines[idx + 1].trim())
    ) {
      flushParagraph();
      closeLists();
      const headers = splitTableCells(trimmed);
      idx += 2; // skip header + separator
      const rows: string[][] = [];
      while (idx < lines.length && lines[idx].trim().startsWith('|')) {
        rows.push(splitTableCells(lines[idx]));
        idx++;
      }
      idx--; // adjust for outer loop increment

      const thead = `<thead><tr>${headers.map((h) => `<th>${renderInlineWithMath(h)}</th>`).join('')}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map((r) => `<tr>${r.map((c) => `<td>${renderInlineWithMath(c)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`;
      htmlParts.push(`<div class="data-table-wrap"><table class="data-table">${thead}${tbody}</table></div>`);
      continue;
    }

    const hMatch = trimmed.match(/^(#{2,4})\s+(.*)$/);
    if (hMatch) {
      flushParagraph();
      closeLists();
      const level = Math.min(hMatch[1].length + 1, 5);
      htmlParts.push(`<h${level} class="md-heading">${renderInlineWithMath(hMatch[2])}</h${level}>`);
      continue;
    }

    const ulMatch = rawLine.match(/^(\s*)[-*]\s+(.*)$/);
    if (ulMatch) {
      flushParagraph();
      if (inOl) {
        htmlParts.push('</ol>');
        inOl = false;
      }
      if (!inUl) {
        htmlParts.push('<ul class="md-list">');
        inUl = true;
      }
      htmlParts.push(`<li>${renderInlineWithMath(ulMatch[2])}</li>`);
      continue;
    }

    const olMatch = rawLine.match(/^(\s*)\d+\.\s+(.*)$/);
    if (olMatch) {
      flushParagraph();
      if (inUl) {
        htmlParts.push('</ul>');
        inUl = false;
      }
      if (!inOl) {
        htmlParts.push('<ol class="md-list">');
        inOl = true;
      }
      htmlParts.push(`<li>${renderInlineWithMath(olMatch[2])}</li>`);
      continue;
    }

    closeLists();
    // Preserve leading indentation for block-by-block proof skeletons
    const indentMatch = rawLine.match(/^( {2,}|\t+)(.*)$/);
    if (indentMatch) {
      const spaces = indentMatch[1].replace(/\t/g, '    ').length;
      const level = Math.min(Math.floor(spaces / 2), 6);
      flushParagraph();
      htmlParts.push(
        `<div class="proof-indent" style="padding-left: ${level * 1.1}rem">${renderInlineWithMath(indentMatch[2])}</div>`
      );
      continue;
    }

    paragraphLines.push(rawLine);
  }

  flushParagraph();
  closeLists();

  // Restore any inline block placeholders if present
  return htmlParts
    .join('')
    .replace(/@@BLOCK_(\d+)@@/g, (_m, idx) => blocks[Number(idx)] ?? '');
}

export const MathText: React.FC<MathTextProps> = ({ text, className = '', inline = false }) => {
  const html = useMemo(() => renderMarkdownMath(text, inline), [text, inline]);
  if (inline) {
    return <span className={`math-text ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return <div className={`math-text ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
};
