import { redirect } from 'next/navigation';

import { getLesson, getUnits, getUserProgress, getUserSubscription } from '@/db/queries';
import { ROUTES } from '@/lib/routes';

import { Quiz } from '../quiz';

type Props = {
  params: Promise<{
    lessonId: string;
  }>;
};

const LessonIdPage = async ({ params }: Props) => {
  const resolvedParams = await params;
  const lessonData = getLesson(Number(resolvedParams.lessonId));
  const userProgressData = getUserProgress();
  const userSubscriptionData = getUserSubscription();
  const unitsData = getUnits();

  const [lesson, userProgress, userSubscription, units] = await Promise.all([
    lessonData,
    userProgressData,
    userSubscriptionData,
    unitsData,
  ]);

  if (!lesson || !userProgress) {
    redirect(ROUTES.LEARN);
  }

  const initialPercentage =
    lesson.challenges.length > 0
      ? (lesson.challenges.filter((challenge) => challenge.completed).length /
          lesson.challenges.length) *
        100
      : 0;
  const lessons = units.flatMap((unit) => unit.lessons);
  const lessonIndex = lessons.findIndex((item) => item.id === lesson.id);

  return (
    <Quiz
      initialLessonId={lesson.id}
      initialLessonChallenges={lesson.challenges}
      initialHearts={userProgress.hearts}
      initialPercentage={initialPercentage}
      userSubscription={userSubscription}
      nextLessonId={lessons[lessonIndex + 1]?.id ?? null}
    />
  );
};

export default LessonIdPage;
