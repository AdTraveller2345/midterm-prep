export type ChapterId = 1 | 2 | 3 | 4 | 5 | 6;

export type MathItemKind =
  | 'definition'
  | 'axiom'
  | 'theorem'
  | 'proposition'
  | 'lemma'
  | 'corollary'
  | 'remark'
  | 'example'
  | 'template';

export type ExamTheme =
  | 'proof-methods'
  | 'metrics-norms'
  | 'sup-inf'
  | 'sequences-general'
  | 'real-sequences-limits'
  | 'divergence-quantifiers';

export interface MathItem {
  id: string;                 // Unique slug, e.g., "ch4-def-4-2-3"
  number: string;             // Exact lecture-note number, e.g., "Definition 4.2.3"
  title: string;              // Concise title, e.g., "Supremum (Least Upper Bound)"
  kind: MathItemKind;
  statement: string;          // Markdown + LaTeX ($...$ inline, $$...$$ display)
  intuition: string;          // Plain-English intuition / mental model
  proofOutline?: string;      // Optional block-by-block proof or key proof idea
  waterproofSyntax?: string;  // Optional Waterproof (.mv) equivalent (especially Ch. 2)
  examFrequency: 'high' | 'medium' | 'core';
  tags: string[];
}

export interface ChapterPitfall {
  title: string;
  mistake: string;
  fix: string;
}

export interface ChapterSection {
  id: string;                 // e.g., "ch4-sec-4-3"
  number: string;             // e.g., "4.3"
  title: string;
  summary: string[];          // High-signal study bullets (Markdown + LaTeX)
  items: MathItem[];
}

export interface ExerciseSubpart {
  label: string;              // e.g., "a", "b"
  prompt: string;             // Markdown + LaTeX
  hint: string;               // Markdown + LaTeX
  skeleton: string;           // Block-by-block proof boilerplate (Markdown + LaTeX)
  solution: string;           // Full rigorous solution in course style (Markdown + LaTeX)
}

export interface Exercise {
  id: string;                 // Unique slug, e.g., "midterm-2023-q1"
  title: string;
  chapterIds: ChapterId[];
  primaryChapter: ChapterId;
  theme: ExamTheme;
  sourceType: 'past-midterm' | 'practice-midterm' | 'past-final' | 'lecture-notes';
  sourceLabel: string;        // e.g., "Midterm 2023 — Exercise 1"
  examGroupId?: string;       // e.g., "midterm-2023" for Midterm Simulator grouping
  difficulty: 'foundational' | 'exam-standard' | 'challenging';
  problem: string;            // Main problem setup or full single-part statement
  subparts?: ExerciseSubpart[];
  hint?: string;              // For single-part exercises
  skeleton?: string;          // For single-part exercises
  solution?: string;          // For single-part exercises
  theoremsUsed: string[];     // Exact lecture-note references used
  commonMistakes: string[];
}

export interface ChapterContent {
  id: ChapterId;
  number: number;
  title: string;
  subtitle: string;
  sourceFile: string;
  examWeight: 'Foundation' | 'High' | 'Very High';
  overview: string;
  keyTakeaways: string[];
  commonPitfalls: ChapterPitfall[];
  sections: ChapterSection[];
  exercises: Exercise[];      // Curated Blue/Orange lecture-note exercises with solutions
}

export interface CheatsheetCard {
  id: string;
  title: string;
  badge?: string;
  chapterRef?: string;
  content: string;            // Markdown + LaTeX
}

export interface CheatsheetTable {
  id: string;
  title: string;
  description?: string;
  headers: string[];
  rows: string[][];
}

export interface DecisionStep {
  condition: string;
  action: string;
  tip?: string;
}

export interface DecisionTree {
  id: string;
  title: string;
  goal: string;
  steps: DecisionStep[];
}

export interface CheatsheetTab {
  id: 'proofs' | 'metrics-reals' | 'sequences-limits' | 'decision-trees';
  label: string;
  subtitle: string;
  cards?: CheatsheetCard[];
  tables?: CheatsheetTable[];
  decisionTrees?: DecisionTree[];
}

export interface ExamMetadata {
  id: string;
  title: string;
  year: string;
  note?: string;
  durationMinutes: number;
}

export interface ExamSlotOccurrence {
  examLabel: string;          // e.g., "Midterm 2023 Q1"
  summary: string;            // Brief formula / task description (Markdown + LaTeX)
  exerciseId: string;         // Must match an ID in ALL_EXERCISES
}

export interface LikelyVariant {
  id: string;
  title: string;
  recognitionCue: string;     // How to spot this variant immediately on the exam
  coreStrategy: string;       // Step-by-step method & exact theorems used
  exampleIds: string[];       // Linked exercises in ALL_EXERCISES
}

export interface QuestionBoilerplate {
  id: string;
  title: string;
  whenToUse: string;
  theoremRefs: string[];
  template: string;           // Block-by-block exam-ready proof template (Markdown + LaTeX)
}

export interface MidtermSlotBlueprint {
  slotNumber: 1 | 2 | 3 | 4;
  id: string;                 // e.g., "slot-q1"
  title: string;              // e.g., "Supremum & Infimum of Sets"
  chapters: ChapterId[];
  theme: ExamTheme;
  frequency: string;          // e.g., "6 / 6 midterms"
  overview: string;
  occurrences: ExamSlotOccurrence[];
  likelyVariants: LikelyVariant[];
  boilerplates: QuestionBoilerplate[];
  graderChecklist: string[];
}
