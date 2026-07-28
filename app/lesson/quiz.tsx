'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { useMount } from 'react-use';
import { toast } from 'sonner';

import { reduceHeart, upsertChallengeProgress } from '@/actions/challenge-progress';
import { ExerciseRenderer } from '@/components/lesson/exercise-renderer';
import { LessonSummary } from '@/components/lesson/lesson-summary';
import { Badge } from '@/components/ui/badge';
import { useLessonSession } from '@/hooks/use-lesson-session';
import { evaluateExercise, getCorrectAnswerLabel } from '@/lib/exercise';
import { ChallengeWithOptions, UserSubscription } from '@/lib/types';
import { useHeartsModal } from '@/store/use-hearts-modal';
import { usePracticeModal } from '@/store/use-practice-modal';

import { Footer } from './footer';
import { Header } from './header';

type Props = {
  initialPercentage: number;
  initialLessonId: number;
  initialLessonChallenges: ChallengeWithOptions[];
  initialHearts: number;
  userSubscription: UserSubscription | null;
  nextLessonId: number | null;
};
export function Quiz({
  initialPercentage,
  initialLessonId,
  initialLessonChallenges: challenges,
  initialHearts,
  userSubscription,
  nextLessonId,
}: Props) {
  const initialIndex = Math.max(
    0,
    challenges.findIndex((challenge) => !challenge.completed)
  );
  const { session, save, clear } = useLessonSession(initialLessonId, initialIndex);
  const [hearts, setHearts] = useState(initialHearts);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const { open: openHearts } = useHeartsModal();
  const { open: openPractice } = usePracticeModal();
  const challenge = challenges[session.activeIndex];
  const percentage = challenge
    ? Math.round((session.activeIndex / Math.max(challenges.length, 1)) * 100)
    : 100;
  useMount(() => {
    if (initialPercentage === 100) openPractice();
  });
  const update = (patch: Partial<typeof session>) =>
    save({ ...session, startedAt: session.startedAt || Date.now(), ...patch });
  const check = () => {
    if (!challenge) return;
    if (session.status !== 'none') {
      if (session.status === 'incorrect') return update({ status: 'none', response: null });
      const nextIndex = session.activeIndex + 1;
      return update({
        activeIndex: nextIndex,
        response: null,
        status: 'none',
        completedAt: nextIndex >= challenges.length ? Date.now() : undefined,
      });
    }
    const correct = evaluateExercise(challenge, session.response);
    startTransition(async () => {
      try {
        if (correct) {
          const result = await upsertChallengeProgress(challenge.id);
          if (result?.error === 'hearts') return openHearts();
          if (result?.heartDelta) setHearts((value) => Math.min(5, value + result.heartDelta));
          update({
            status: 'correct',
            correctCount: session.correctCount + 1,
            xpEarned: session.xpEarned + (result?.awardedPoints ?? 0),
            learnedWords: [
              ...session.learnedWords,
              ...challenge.challengeOptions
                .filter((option) => option.correct)
                .map((option) => option.text),
            ],
          });
        } else {
          const result = await reduceHeart(challenge.id);
          if (result?.error === 'hearts') return openHearts();
          if (result?.heartDelta) setHearts((value) => Math.max(0, value + result.heartDelta));
          update({
            status: 'incorrect',
            incorrectCount: session.incorrectCount + 1,
            mistakes: [...session.mistakes, challenge.question],
          });
        }
      } catch (error) {
        console.error(error);
        toast.error('Your answer could not be saved. Please try again.');
      }
    });
  };
  if (!challenge)
    return (
      <LessonSummary
        correct={session.correctCount}
        incorrect={session.incorrectCount}
        elapsedSeconds={Math.max(
          1,
          Math.round(((session.completedAt ?? session.startedAt) - session.startedAt) / 1000)
        )}
        xp={session.xpEarned}
        words={session.learnedWords}
        mistakes={session.mistakes}
        onRestart={() => {
          clear();
          router.refresh();
        }}
        nextLessonId={nextLessonId}
      />
    );
  return (
    <div className="flex min-h-dvh flex-col">
      <Header
        hearts={hearts}
        percentage={Math.max(initialPercentage === 100 ? 0 : initialPercentage, percentage)}
        hasActiveSubscription={!!userSubscription?.isActive}
        current={session.activeIndex + 1}
        total={challenges.length}
      />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-8 sm:px-6">
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2">
            <Badge variant="outline">Difficulty {challenge.difficulty}</Badge>
            {challenge.allowSkip && <Badge variant="secondary">Skippable</Badge>}
          </div>
          <p className="text-sm font-semibold text-primary">
            {challenge.instruction ?? 'Choose or enter the best answer'}
          </p>
          <h1 className="mt-2 font-heading text-2xl font-bold sm:text-3xl">{challenge.question}</h1>
        </div>
        <ExerciseRenderer
          exercise={challenge}
          response={session.response}
          onChange={(response) => session.status === 'none' && update({ response })}
          disabled={pending || session.status !== 'none'}
        />
      </main>
      <Footer
        disabled={pending || session.response == null || session.response === ''}
        status={session.status}
        onCheck={check}
        explanation={
          session.status === 'none'
            ? undefined
            : session.status === 'correct'
              ? (challenge.explanation ?? 'That is correct.')
              : `${challenge.explanation ?? 'Review the answer and try once more.'} Correct answer: ${getCorrectAnswerLabel(challenge)}`
        }
        onSkip={
          challenge.allowSkip
            ? () => {
                const nextIndex = session.activeIndex + 1;
                update({
                  activeIndex: nextIndex,
                  response: null,
                  status: 'none',
                  completedAt: nextIndex >= challenges.length ? Date.now() : undefined,
                });
              }
            : undefined
        }
      />
    </div>
  );
}
