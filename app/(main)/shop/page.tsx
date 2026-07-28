import Image from 'next/image';
import { redirect } from 'next/navigation';

import { FeedWrapper } from '@/components/element/feed-wrapper';
import { StickyWrapper } from '@/components/element/sticky-wrapper';
import { UserProgress } from '@/components/element/user-progress';
import { getUserProgress, getUserSubscription } from '@/db/queries';
import { ROUTES } from '@/lib/routes';

import { Items } from './items';

const ShopPage = async () => {
  const [userProgress, userSubscription] = await Promise.all([
    getUserProgress(),
    getUserSubscription(),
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
          hasActiveSubscription={isPro}
          hearts={userProgress.hearts}
          points={userProgress.points}
        />
      </StickyWrapper>
      <FeedWrapper>
        <div className="w-full flex flex-col items-center">
          <Image src="/shop.svg" alt="Shop" width={90} height={90} />
          <h1 className="my-6 text-center font-heading text-3xl font-bold">Shop</h1>
          <p className="text-center text-muted-foreground text-lg mb-6">
            Spend your points on cool stuff
          </p>
          <Items
            hearts={userProgress.hearts}
            points={userProgress.points}
            hasActiveSubscription={isPro}
          />
        </div>
      </FeedWrapper>
    </div>
  );
};

export default ShopPage;
