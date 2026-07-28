import { redirect } from 'next/navigation';

import { DashboardOverview } from '@/components/dashboard/dashboard-overview';
import { FeedWrapper } from '@/components/element/feed-wrapper';
import { EmptyState } from '@/components/element/page-state';
import { StickyWrapper } from '@/components/element/sticky-wrapper';
import { UserProgress } from '@/components/element/user-progress';
import {
  getCourseProgress,
  getLessonPercentage,
  getTopTenUsers,
  getUnits,
  getUserProgress,
  getUserSubscription,
} from '@/db/queries';
import { ROUTES } from '@/lib/routes';

import { Header } from './header';
import { Unit } from './unit';

const LearnPage = async () => {
  const userProgressData = getUserProgress();
  const unitsData = getUnits();
  const courseProgressData = getCourseProgress();
  const lessonPercentageData = getLessonPercentage();
  const userSubscriptionData = getUserSubscription();
  const leaderboardData = getTopTenUsers();

  const [userProgress, units, courseProgress, lessonPercentage, userSubscription, leaderboard] =
    await Promise.all([
      userProgressData,
      unitsData,
      courseProgressData,
      lessonPercentageData,
      userSubscriptionData,
      leaderboardData,
    ]);

  if (!userProgress || !userProgress.activeCourse || !courseProgress) {
    redirect(ROUTES.COURSES);
  }

  const lessons = units.flatMap((unit) => unit.lessons);
  const completedLessons = lessons.filter((lesson) => lesson.completed).length;
  const overallPercentage = lessons.length
    ? Math.round((completedLessons / lessons.length) * 100)
    : 0;
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const activeLesson = courseProgress.activeLesson;

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-row-reverse gap-8 px-4 py-6 sm:px-6 lg:px-8">
      <StickyWrapper>
        <UserProgress
          activeCourse={userProgress?.activeCourse}
          hearts={userProgress?.hearts}
          points={userProgress?.points}
          hasActiveSubscription={!!userSubscription?.isActive}
        />
      </StickyWrapper>
      <FeedWrapper>
        <DashboardOverview
          greeting={greeting}
          userName={userProgress.userName}
          course={userProgress.activeCourse}
          points={userProgress.points}
          hearts={userProgress.hearts}
          completedLessons={completedLessons}
          totalLessons={lessons.length}
          overallPercentage={overallPercentage}
          nextLesson={
            activeLesson
              ? {
                  id: activeLesson.id,
                  title: activeLesson.title,
                  unitTitle: activeLesson.unit.title,
                }
              : null
          }
          nextLessonPercentage={lessonPercentage}
          leaderboard={leaderboard}
        />
        <div className="my-10 flex items-center gap-4">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
            Learning path
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>
        <Header title={userProgress?.activeCourse?.title} />
        {units.length === 0 && (
          <EmptyState
            title="This course has no lessons yet"
            description="Choose another course for now. New lessons will appear here once they are published."
          />
        )}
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
