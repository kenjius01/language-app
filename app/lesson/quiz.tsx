/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import Confetti from 'react-confetti';
import { useAudio, useMount, useWindowSize } from 'react-use';
import { toast } from 'sonner';

import { reduceHeart, upsertChallengeProgress } from '@/actions/challenge-progress';
import { ROUTES } from '@/lib/routes';
import { ChallengeStatus, ChallengeWithOptions, UserSubscription } from '@/lib/types';
import { useHeartsModal } from '@/store/use-hearts-modal';
import { usePracticeModal } from '@/store/use-practice-modal';

import { Challenge } from './challenge';
import { Footer } from './footer';
import { Header } from './header';
import { QuestionBubble } from './question-bubble';
import { ResultCard } from './result-card';

type Props = {
  initialPercentage: number;
  initialLessonId: number;
  initialLessonChallenges: ChallengeWithOptions[];
  initialHearts: number;
  userSubscription: UserSubscription | null;
};
export const Quiz = ({
  initialPercentage,
  initialLessonId,
  initialLessonChallenges,
  initialHearts,
  userSubscription,
}: Props) => {
  const { width, height } = useWindowSize();
  const { open: openHeartsModal } = useHeartsModal();
  const { open: openPracticeModal } = usePracticeModal();
  const router = useRouter();

  const [finishAudio, _f, finishControls] = useAudio({ src: '/finish.mp3' });
  const [correctAudio, _c, correctControls] = useAudio({ src: '/correct.wav' });
  const [incorrectAudio, _i, incorrectControls] = useAudio({ src: '/incorrect.wav' });
  const [pending, startTransition] = useTransition();

  const [hearts, setHearts] = useState(initialHearts);
  const [percentage, setPercentage] = useState(() => {
    return initialPercentage === 100 ? 0 : initialPercentage;
  });
  const [challenges, setChallenges] = useState(initialLessonChallenges);
  const [activeIndex, setActiveIndex] = useState(() => {
    const uncompletedIndex = challenges.findIndex((challenge) => !challenge.completed);
    return uncompletedIndex === -1 ? 0 : uncompletedIndex;
  });
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [status, setStatus] = useState<ChallengeStatus>('none');
  const [lessonId] = useState(initialLessonId);

  const challenge = challenges[activeIndex];
  const options = challenge?.challengeOptions || [];
  const title = challenge?.type === 'ASSIST' ? 'Select the correct answer' : challenge?.question;

  useMount(() => {
    if (initialPercentage === 100) {
      openPracticeModal();
    }
  });

  const onSelectOption = (optionId: number) => {
    if (status !== 'none') return;
    setSelectedOption(optionId);
  };
  const onNext = () => {
    setActiveIndex((prev) => prev + 1);
  };

  const handleCorrectAnswer = () => {
    startTransition(() => {
      upsertChallengeProgress(challenge.id)
        .then((res) => {
          if (res?.error === 'hearts') {
            openHeartsModal();
            return;
          }
          correctControls.play();
          setStatus('correct');
          setPercentage((prev) => prev + 100 / challenges.length);
          if (initialPercentage === 100) {
            setHearts((prev) => Math.min(prev + 1, 5));
          }
        })
        .catch((err) => {
          toast.error('Something went wrong!');
          console.error(err);
        });
    });
  };

  const handleIncorrectAnswer = () => {
    startTransition(() => {
      reduceHeart(challenge.id)
        .then((res) => {
          if (res?.error === 'hearts') {
            openHeartsModal();
            return;
          }
          incorrectControls.play();
          setStatus('incorrect');
          if (!res?.error) {
            setHearts((prev) => Math.max(prev - 1, 0));
          }
        })
        .catch((err) => {
          toast.error('Something went wrong!');
          console.error(err);
        });
    });
  };

  const onContinue = () => {
    if (!selectedOption) return;
    if (status === 'incorrect') {
      setStatus('none');
      setSelectedOption(null);
      return;
    }
    if (status === 'correct') {
      if (activeIndex === challenges.length - 1) {
        finishControls.play();
      }
      onNext();
      setStatus('none');
      setSelectedOption(null);
      return;
    }
    const correctOption = options.find((option) => option.correct);
    if (!correctOption) return;
    if (selectedOption === correctOption.id) {
      handleCorrectAnswer();
    } else {
      handleIncorrectAnswer();
    }
  };
  if (!challenge) {
    return (
      <>
        {finishAudio}
        {correctAudio}
        {incorrectAudio}
        <Confetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={500}
          tweenDuration={10000}
        />
        <div className="flex flex-col gap-y-4 lg:gap-y-8 max-w-lg mx-auto text-center items-center justify-center h-full">
          <Image
            src="/finish.svg"
            alt="Finish"
            className="hidden lg:block"
            height={100}
            width={100}
          />
          <Image
            src="/finish.svg"
            alt="Finish"
            className="block lg:hidden"
            height={50}
            width={50}
          />
          <h1 className="text-xl lg:text-3xl font-bold text-neutral-700">
            Great job! <br /> You&apos;ve completed the lesson.
          </h1>
          <div className="flex items-center gap-x-4 w-full">
            <ResultCard variant="points" value={challenges.length * 10} />
            <ResultCard variant="hearts" value={hearts} />
          </div>
        </div>
        <Footer lessonId={lessonId} status="completed" onCheck={() => router.push(ROUTES.LEARN)} />
      </>
    );
  }

  return (
    <>
      {finishAudio}
      {correctAudio}
      {incorrectAudio}
      <Header
        hearts={hearts}
        percentage={percentage}
        hasActiveSubscription={!!userSubscription?.isActive}
      />
      <div className="flex-1">
        <div className="h-full flex items-center justify-center">
          <div className="lg:min-h-87.5 lg:w-150 w-full px-6 lg:px-0 flex flex-col gap-y-12">
            <h1 className="text-lg lg:text-3xl text-center lg:text-start font-bold text-neutral-700">
              {title}
            </h1>
            <div>
              {challenge.type === 'ASSIST' && <QuestionBubble question={challenge.question} />}
              <Challenge
                options={options}
                onSelect={onSelectOption}
                status={status}
                selectOption={selectedOption}
                disabled={pending}
                type={challenge.type}
              />
            </div>
          </div>
        </div>
      </div>
      <Footer disabled={pending || !selectedOption} status={status} onCheck={onContinue} />
    </>
  );
};
