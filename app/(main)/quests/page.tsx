import Image from 'next/image';
import { redirect } from 'next/navigation';

import { FeedWrapper } from '@/components/element/feed-wrapper';
import { Promo } from '@/components/element/promo';
import { StickyWrapper } from '@/components/element/sticky-wrapper';
import { UserProgress } from '@/components/element/user-progress';
import { Progress } from '@/components/ui/progress';
import { getUserProgress, getUserSubscription } from '@/db/queries';
import { quests } from '@/lib/constant';
import { ROUTES } from '@/lib/routes';

const QuestsPage = async () => {
  const userProgressData = getUserProgress();
  const userSubscriptionData = getUserSubscription();

  const [userProgress, userSubscription] = await Promise.all([
    userProgressData,
    userSubscriptionData,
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
      </StickyWrapper>
      <FeedWrapper>
        <div className="w-full flex flex-col items-center">
          <Image src="/quests.svg" alt="Quests" height={90} width={90} />
          <h1 className="my-6 text-center font-heading text-3xl font-bold">Quests</h1>
          <p className="text-muted-foreground text-center text-lg mb-6">
            Complete quests by earning points.
          </p>
          <ul className="w-full">
            {quests.map((quest) => {
              const progress = (userProgress.points / quest.value) * 100;

              return (
                <li className="flex w-full items-center gap-x-4 border-t p-4" key={quest.title}>
                  <Image src="/points.svg" alt="Points" width={60} height={60} />
                  <div className="flex flex-col gap-y-2 w-full">
                    <p className="text-base font-bold text-foreground sm:text-xl">{quest.title}</p>
                    <Progress value={progress} className="h-3" />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </FeedWrapper>
    </div>
  );
};

export default QuestsPage;
