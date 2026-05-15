import { FeedWrapper } from '@/components/element/feed-wrapper';
import { StickyWrapper } from '@/components/element/sticky-wrapper';
import { UserProgress } from '@/components/element/user-progress';

import { Header } from './header';

const LearnPage = () => {
  return (
    <div className="flex flex-row-reverse gap-12 px-6">
      <StickyWrapper>
        <UserProgress
          activeCourse={{
            title: 'Spanish for Beginners',
            imageSrc: '/es.svg',
          }}
          hearts={5}
          points={100}
          hasActiveSubscription={false}
        />
      </StickyWrapper>
      <FeedWrapper>
        <Header title="Spanish" />
        <div className="space-y-4"></div>
      </FeedWrapper>
    </div>
  );
};

export default LearnPage;
