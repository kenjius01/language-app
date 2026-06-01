import { redirect } from 'next/navigation';

import { getLesson, getUserProgress } from '@/db/queries';
import { ROUTES } from '@/lib/routes';

import { Quiz } from './quiz';

const LessonPage = async () => {
  const lessonData = getLesson();
  const userProgressData = getUserProgress();

  const [lesson, userProgress] = await Promise.all([lessonData, userProgressData]);

  if (!lesson || !userProgress) {
    console.log({ lesson, userProgress });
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
      userSubscription={null}
    />
  );
};

export default LessonPage;
