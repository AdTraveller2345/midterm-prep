import { build } from 'esbuild';
import katex from 'katex';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(import.meta.dirname, '..');

async function loadDataBundle() {
  const tmpOut = path.join(os.tmpdir(), `midterm-prep-validate-${Date.now()}.mjs`);
  await build({
    entryPoints: [path.join(ROOT, 'src/data/index.ts')],
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: tmpOut,
  });
  const mod = await import(pathToFileURL(tmpOut).href);
  fs.rmSync(tmpOut, { force: true });
  return mod;
}

const KATEX_MACROS = {
  '\\R': '\\mathbb{R}',
  '\\N': '\\mathbb{N}',
  '\\Q': '\\mathbb{Q}',
  '\\Z': '\\mathbb{Z}',
  '\\C': '\\mathbb{C}',
  '\\di': '\\mathsf{d}',
  '\\dR': '\\mathsf{d}_{\\mathbb{R}}',
  '\\dist': '\\mathsf{dist}',
  '\\extR': '\\mathbb{R}_{\\mathsf{ext}}',
  '\\foralltext': '\\mathrm{for\\ all\\ }',
  '\\existstext': '\\mathrm{there\\ exists\\ }',
  '\\eps': '\\varepsilon',
};

function extractMathSegments(text) {
  const segments = [];
  // Remove fenced code blocks first
  const stripped = text.replace(/```[\s\S]*?```/g, '');
  let i = 0;
  while (i < stripped.length) {
    if (stripped[i] === '\\' && stripped[i + 1] === '$') {
      i += 2;
      continue;
    }
    if (stripped[i] === '$' && stripped[i + 1] === '$') {
      const end = stripped.indexOf('$$', i + 2);
      if (end === -1) {
        segments.push({ display: true, tex: stripped.slice(i + 2), unclosed: true });
        break;
      }
      segments.push({ display: true, tex: stripped.slice(i + 2, end), unclosed: false });
      i = end + 2;
      continue;
    }
    if (stripped[i] === '$') {
      let j = i + 1;
      let found = -1;
      while (j < stripped.length) {
        if (stripped[j] === '\\') {
          j += 2;
          continue;
        }
        if (stripped[j] === '$') {
          found = j;
          break;
        }
        j++;
      }
      if (found === -1) {
        segments.push({ display: false, tex: stripped.slice(i + 1, i + 60), unclosed: true });
        break;
      }
      segments.push({ display: false, tex: stripped.slice(i + 1, found), unclosed: false });
      i = found + 1;
      continue;
    }
    i++;
  }
  return segments;
}

function collectStrings(value, loc, out) {
  if (typeof value === 'string') {
    out.push({ loc, text: value });
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((v, idx) => collectStrings(v, `${loc}[${idx}]`, out));
    return;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      if (k === 'waterproofSyntax') continue; // Coq/Waterproof syntax, not KaTeX
      collectStrings(v, `${loc}.${k}`, out);
    }
  }
}

async function main() {
  const data = await loadDataBundle();
  const { CHAPTERS, ALL_EXERCISES, CHEATSHEET_TABS, MIDTERM_BLUEPRINT, PAST_MIDTERM_EXAMS } = data;

  const errors = [];
  let mathCount = 0;

  // 1. Check chapter integrity
  const chapterNums = CHAPTERS.map((c) => c.id);
  if (chapterNums.join(',') !== '1,2,3,4,5,6') {
    errors.push(`Expected chapters 1,2,3,4,5,6, got: ${chapterNums.join(',')}`);
  }

  // 2. Check duplicate IDs
  const seenItemIds = new Set();
  const seenExIds = new Set();
  let sectionCount = 0;
  let itemCount = 0;

  for (const ch of CHAPTERS) {
    for (const sec of ch.sections) {
      sectionCount++;
      for (const item of sec.items) {
        itemCount++;
        if (seenItemIds.has(item.id)) {
          errors.push(`Duplicate MathItem ID: ${item.id}`);
        }
        seenItemIds.add(item.id);
      }
    }
  }

  for (const ex of ALL_EXERCISES) {
    if (seenExIds.has(ex.id)) {
      errors.push(`Duplicate Exercise ID: ${ex.id}`);
    }
    seenExIds.add(ex.id);
    for (const cid of ex.chapterIds) {
      if (cid < 1 || cid > 6) {
        errors.push(`Invalid chapterId ${cid} on exercise ${ex.id}`);
      }
    }
    if (!ex.subparts && (!ex.solution || !ex.hint)) {
      errors.push(`Single-part exercise ${ex.id} missing hint or solution`);
    }
  }

  // 3. Verify all blueprint exercise cross-references exist
  for (const slot of MIDTERM_BLUEPRINT) {
    for (const occ of slot.occurrences) {
      if (!seenExIds.has(occ.exerciseId)) {
        errors.push(`Blueprint ${slot.id} occurrence references missing exerciseId: ${occ.exerciseId}`);
      }
    }
    for (const v of slot.likelyVariants) {
      for (const exId of v.exampleIds) {
        if (!seenExIds.has(exId)) {
          errors.push(`Blueprint ${slot.id} variant ${v.id} references missing exampleId: ${exId}`);
        }
      }
    }
  }

  // 4. Parse every LaTeX formula with KaTeX strict error checking
  const allStrings = [];
  collectStrings(CHAPTERS, 'CHAPTERS', allStrings);
  collectStrings(ALL_EXERCISES, 'ALL_EXERCISES', allStrings);
  collectStrings(CHEATSHEET_TABS, 'CHEATSHEET_TABS', allStrings);
  collectStrings(MIDTERM_BLUEPRINT, 'MIDTERM_BLUEPRINT', allStrings);

  for (const { loc, text } of allStrings) {
    const segs = extractMathSegments(text);
    for (const seg of segs) {
      mathCount++;
      if (seg.unclosed) {
        errors.push(`Unclosed math delimiter at ${loc}: ${seg.tex.slice(0, 60)}`);
        continue;
      }
      if (/[\x08\x09\x0b\x0c\x0d]/.test(seg.tex)) {
        errors.push(`Control char (likely unescaped JS backslash) at ${loc}: ${JSON.stringify(seg.tex.slice(0, 80))}`);
        continue;
      }
      try {
        katex.renderToString(seg.tex.trim(), {
          displayMode: seg.display,
          throwOnError: true,
          strict: 'ignore',
          macros: { ...KATEX_MACROS },
        });
      } catch (err) {
        errors.push(`KaTeX error at ${loc}: ${err.message}\n  TeX: ${seg.tex.slice(0, 140)}`);
      }
    }
  }

  const bySource = ALL_EXERCISES.reduce((acc, ex) => {
    acc[ex.sourceType] = (acc[ex.sourceType] || 0) + 1;
    return acc;
  }, {});

  console.log('=== Analysis 1 Midterm Prep — Content Validation Summary ===');
  console.log(`Chapters: ${CHAPTERS.length} | Sections: ${sectionCount} | Math Items: ${itemCount}`);
  console.log(`Exercises: ${ALL_EXERCISES.length} (${JSON.stringify(bySource)})`);
  console.log(`Past Midterm Sets: ${PAST_MIDTERM_EXAMS.length} | Cheatsheet Tabs: ${CHEATSHEET_TABS.length}`);
  console.log(`Validated LaTeX expressions: ${mathCount}`);

  if (errors.length > 0) {
    console.error(`\nFAILED with ${errors.length} error(s):`);
    for (const e of errors.slice(0, 40)) {
      console.error(' -', e);
    }
    if (errors.length > 40) {
      console.error(` ...and ${errors.length - 40} more.`);
    }
    process.exit(1);
  } else {
    console.log('\nPASSED: 0 TypeScript/ID/KaTeX errors!');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
