import { chapter1 } from './chapters/ch1';
import { chapter2 } from './chapters/ch2';
import { chapter3 } from './chapters/ch3';
import { chapter4 } from './chapters/ch4';
import { chapter5 } from './chapters/ch5';
import { chapter6 } from './chapters/ch6';
import { cheatsheetTabs } from './cheatsheet';
import { MIDTERM_BLUEPRINT } from './blueprint';
import { PAST_MIDTERM_EXAMS, pastMidtermExercises } from './exercises/pastMidterms';
import { pastFinalExercises } from './exercises/pastFinals';
import { ChapterContent, CheatsheetTab, ExamMetadata, Exercise } from '../types/content';

export const CHAPTERS: ChapterContent[] = [
  chapter1,
  chapter2,
  chapter3,
  chapter4,
  chapter5,
  chapter6,
];

export const CHAPTER_EXERCISES: Exercise[] = CHAPTERS.flatMap((ch) => ch.exercises);

export const ALL_EXERCISES: Exercise[] = [
  ...pastMidtermExercises,
  ...pastFinalExercises,
  ...CHAPTER_EXERCISES,
];

export const CHEATSHEET_TABS: CheatsheetTab[] = cheatsheetTabs;

export { MIDTERM_BLUEPRINT, PAST_MIDTERM_EXAMS };
export type { ExamMetadata };
