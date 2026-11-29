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
 * Splits a string into plain-text / inline-math / display-math segments,
 * then renders basic markdown (bold, italic, inline code) outside math.
 */
function renderInlineWithMath(input: string): string {
  const tokens: { type: 'text' | 'inline-math' | 'display-math' | 'code'; value: string }[] = [];
  let i = 0;
  let buf = '';

  const flushText = () => {
    if (buf) {
      tokens.push({ type: 'text', value: buf });
      buf = '';
    }
  };

  while (i < input.length) {
    // Escaped dollar \$
    if (input[i] === '\\' && input[i + 1] === '$') {
      buf += '$';
      i += 2;
      continue;
    }

    // Display math $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        flushText();
        tokens.push({ type: 'display-math', value: input.slice(i + 2, end) });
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
        flushText();
        tokens.push({ type: 'inline-math', value: input.slice(i + 1, found) });
        i = found + 1;
        continue;
      }
    }

    // Inline code `...`
    if (input[i] === '`') {
      const end = input.indexOf('`', i + 1);
      if (end !== -1) {
        flushText();
        tokens.push({ type: 'code', value: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    buf += input[i];
    i++;
  }
  flushText();

  return tokens
    .map((tok) => {
      if (tok.type === 'display-math') {
        return `<div class="math-display">${renderKatex(tok.value, true)}</div>`;
      }
      if (tok.type === 'inline-math') {
        return renderKatex(tok.value, false);
      }
      if (tok.type === 'code') {
        return `<code class="inline-code">${escapeHtml(tok.value)}</code>`;
      }
      let html = escapeHtml(tok.value);
      // Bold **...**
      html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      // Italic *...* (avoid matching stray asterisks)
      html = html.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
      return html;
    })
    .join('');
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

  for (const rawLine of lines) {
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
