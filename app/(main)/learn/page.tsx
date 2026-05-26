import { redirect } from 'next/navigation';

import { FeedWrapper } from '@/components/element/feed-wrapper';
import { StickyWrapper } from '@/components/element/sticky-wrapper';
import { UserProgress } from '@/components/element/user-progress';
import { getCourseProgress, getLessonPercentage, getUnits, getUserProgress } from '@/db/queries';
import { ROUTES } from '@/lib/routes';

import { Header } from './header';
import { Unit } from './unit';

const LearnPage = async () => {
  const userProgressData = getUserProgress();
  const unitsData = getUnits();
  const courseProgressData = getCourseProgress();
  const lessonPercentageData = getLessonPercentage();

  const [userProgress, units, courseProgress, lessonPercentage] = await Promise.all([
    userProgressData,
    unitsData,
    courseProgressData,
    lessonPercentageData,
  ]);

  if (!userProgress || !userProgress.activeCourse || !courseProgress) {
    redirect(ROUTES.COURSES);
  }

  return (
    <div className="flex flex-row-reverse gap-12 px-6">
      <StickyWrapper>
        <UserProgress
          activeCourse={userProgress?.activeCourse}
          hearts={userProgress?.hearts}
          points={userProgress?.points}
          hasActiveSubscription={false}
        />
      </StickyWrapper>
      <FeedWrapper>
        <Header title={userProgress?.activeCourse?.title} />
        <div className="space-y-4">
          {units.map((unit) => (
            <div key={unit.id} className="space-y-4">
              <Unit
                id={unit.id}
                title={unit.title}
                order={unit.order}
                description={unit.description}
                lessons={unit.lessons}
                activeLesson={courseProgress.activeLesson}
                activeLessonPercentage={lessonPercentage}
              />
            </div>
          ))}
        </div>
      </FeedWrapper>
    </div>
  );
};

export default LearnPage;
