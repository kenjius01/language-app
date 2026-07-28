import Image from 'next/image';
import { redirect } from 'next/navigation';

import { FeedWrapper } from '@/components/element/feed-wrapper';
import { EmptyState } from '@/components/element/page-state';
import { Promo } from '@/components/element/promo';
import { Quests } from '@/components/element/quests';
import { StickyWrapper } from '@/components/element/sticky-wrapper';
import { UserProgress } from '@/components/element/user-progress';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { getTopTenUsers, getUserProgress, getUserSubscription } from '@/db/queries';
import { ROUTES } from '@/lib/routes';

const LearderboardPage = async () => {
  const userProgressData = getUserProgress();
  const userSubscriptionData = getUserSubscription();
  const leaderboardData = getTopTenUsers();

  const [userProgress, userSubscription, leaderboard] = await Promise.all([
    userProgressData,
    userSubscriptionData,
    leaderboardData,
  ]);

  if (!userProgress || !userProgress.activeCourse) {
    redirect(ROUTES.COURSES);
  }

  const isPro = !!userSubscription?.isActive;

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-row-reverse gap-8 px-4 py-6 sm:px-6 lg:px-8">
      <StickyWrapper>
        <UserProgress
          activeCourse={userProgress.activeCourse}
          hearts={userProgress.hearts}
          points={userProgress.points}
          hasActiveSubscription={isPro}
        />
        {!isPro && <Promo />}
        <Quests points={userProgress.points} />
      </StickyWrapper>
      <FeedWrapper>
        <div className="w-full flex flex-col items-center">
          <Image src="/leaderboard.svg" alt="Leaderboard" height={90} width={90} />
          <h1 className="my-6 text-center font-heading text-3xl font-bold">Leaderboard</h1>
          <p className="text-muted-foreground text-center text-lg mb-6">
            See where you stand among other learners in the community.
          </p>
          <Separator className="mb-4 h-0.5 rounded-full" />
          {leaderboard.length === 0 && (
            <EmptyState
              title="No learners ranked yet"
              description="Rankings will appear after learners earn their first XP."
            />
          )}
          {leaderboard.map((userProgress, index) => (
            <div
              key={userProgress.userId}
              className="flex w-full items-center rounded-xl px-3 py-2 hover:bg-muted/60 sm:px-4"
            >
              <p className="mr-2 font-bold text-secondary sm:mr-4">{index + 1}</p>
              <Avatar className="mx-2 size-10 border bg-secondary sm:mr-6 sm:size-12">
                <AvatarImage className="object-cover" src={userProgress.userImageSrc} />
              </Avatar>
              <p className="min-w-0 flex-1 truncate font-bold">{userProgress.userName}</p>
              <p className="text-muted-foreground">{userProgress.points} XP</p>
            </div>
          ))}
        </div>
      </FeedWrapper>
    </div>
  );
};

export default LearderboardPage;
