import { useState, useEffect, useCallback } from 'react';

export type ItemConfidence = 'mastered' | 'hard' | 'review';
export type ExerciseState = 'todo' | 'solved' | 'flagged';

export interface ExamAttemptRecord {
  examId: string;
  score: number;
  maxScore: number;
  date: string;
}

export interface StudyProgress {
  theme: 'light' | 'dark';
  itemConfidence: Record<string, ItemConfidence>;
  reviewedSections: Record<string, boolean>;
  exerciseStatus: Record<string, ExerciseState>;
  scratchpads: Record<string, string>;
  examAttempts: ExamAttemptRecord[];
}

const STORAGE_KEY = 'analysis1-midterm-prep-v1';

const DEFAULT_PROGRESS: StudyProgress = {
  theme: 'light',
  itemConfidence: {},
  reviewedSections: {},
  exerciseStatus: {},
  scratchpads: {},
  examAttempts: [],
};

function loadProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      itemConfidence: parsed.itemConfidence ?? {},
      reviewedSections: parsed.reviewedSections ?? {},
      exerciseStatus: parsed.exerciseStatus ?? {},
      scratchpads: parsed.scratchpads ?? {},
      examAttempts: Array.isArray(parsed.examAttempts) ? parsed.examAttempts : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useStudyProgress() {
  const [progress, setProgress] = useState<StudyProgress>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', progress.theme);
  }, [progress.theme]);

  const toggleTheme = useCallback(() => {
    setProgress((p) => ({ ...p, theme: p.theme === 'light' ? 'dark' : 'light' }));
  }, []);

  const setItemConfidence = useCallback((itemId: string, confidence: ItemConfidence | null) => {
    setProgress((p) => {
      const next = { ...p.itemConfidence };
      if (confidence === null) {
        delete next[itemId];
      } else {
        next[itemId] = confidence;
      }
      return { ...p, itemConfidence: next };
    });
  }, []);

  const toggleSectionReviewed = useCallback((sectionId: string) => {
    setProgress((p) => ({
      ...p,
      reviewedSections: {
        ...p.reviewedSections,
        [sectionId]: !p.reviewedSections[sectionId],
      },
    }));
  }, []);

  const setExerciseStatus = useCallback((exerciseId: string, status: ExerciseState) => {
    setProgress((p) => ({
      ...p,
      exerciseStatus: {
        ...p.exerciseStatus,
        [exerciseId]: status,
      },
    }));
  }, []);

  const setScratchpad = useCallback((exerciseId: string, text: string) => {
    setProgress((p) => ({
      ...p,
      scratchpads: {
        ...p.scratchpads,
        [exerciseId]: text,
      },
    }));
  }, []);

  const recordExamAttempt = useCallback((attempt: ExamAttemptRecord) => {
    setProgress((p) => ({
      ...p,
      examAttempts: [attempt, ...p.examAttempts].slice(0, 30),
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress((p) => ({
      ...DEFAULT_PROGRESS,
      theme: p.theme,
    }));
  }, []);

  return {
    progress,
    toggleTheme,
    setItemConfidence,
    toggleSectionReviewed,
    setExerciseStatus,
    setScratchpad,
    recordExamAttempt,
    resetProgress,
  };
}
