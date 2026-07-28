'use client';

import { useCallback, useSyncExternalStore } from 'react';

import { ChallengeStatus, ExerciseResponse } from '@/lib/types';

export type LessonSession = {
  activeIndex: number;
  response: ExerciseResponse;
  status: ChallengeStatus;
  correctCount: number;
  incorrectCount: number;
  startedAt: number;
  mistakes: string[];
  learnedWords: string[];
  completedAt?: number;
  xpEarned: number;
};
const eventName = 'lingo-lesson-session';
const fallback = (startedAt: number): LessonSession => ({
  activeIndex: 0,
  response: null,
  status: 'none',
  correctCount: 0,
  incorrectCount: 0,
  startedAt,
  mistakes: [],
  learnedWords: [],
  xpEarned: 0,
});

export function useLessonSession(lessonId: number, initialIndex: number) {
  const key = `lingo:lesson:${lessonId}`;
  const subscribe = useCallback((listener: () => void) => {
    window.addEventListener(eventName, listener);
    return () => window.removeEventListener(eventName, listener);
  }, []);
  const getSnapshot = useCallback(() => window.localStorage.getItem(key) ?? '', [key]);
  const raw = useSyncExternalStore(subscribe, getSnapshot, () => '');
  let session = { ...fallback(0), activeIndex: initialIndex };
  if (raw) {
    try {
      session = { ...session, ...(JSON.parse(raw) as LessonSession) };
    } catch {
      /* discard invalid drafts */
    }
  }
  const save = useCallback(
    (next: LessonSession) => {
      window.localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new Event(eventName));
    },
    [key]
  );
  const clear = useCallback(() => {
    window.localStorage.removeItem(key);
    window.dispatchEvent(new Event(eventName));
  }, [key]);
  return { session, save, clear };
}
