import { redirect } from 'next/navigation';

import { getLesson, getUserProgress, getUserSubscription } from '@/db/queries';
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

  const [lesson, userProgress, userSubscription] = await Promise.all([
    lessonData,
    userProgressData,
    userSubscriptionData,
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

  return (
    <Quiz
      initialLessonId={lesson.id}
      initialLessonChallenges={lesson.challenges}
      initialHearts={userProgress.hearts}
      initialPercentage={initialPercentage}
      userSubscription={userSubscription}
    />
  );
};

export default LessonIdPage;
