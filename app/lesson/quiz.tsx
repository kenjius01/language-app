'use client';

import { useState } from 'react';

import { challengeOptions, challenges } from '@/db/schema';

import { Header } from './header';

type Props = {
  initialPercentage: number;
  initialLessonId: number;
  initialLessonChallenges: typeof challenges.$inferSelect &
    {
      completed: boolean;
      challengeOptions: (typeof challengeOptions.$inferSelect)[];
    }[];
  initialHearts: number;
  userSubscription: any;
};
export const Quiz = ({
  initialPercentage,
  initialLessonId,
  initialLessonChallenges,
  initialHearts,
  userSubscription,
}: Props) => {
  const [hearts, setHearts] = useState(initialHearts);
  const [percentage, setPercentage] = useState(initialPercentage);
  return (
    <div>
      <Header
        hearts={hearts}
        percentage={percentage}
        hasActiveSubscription={!!userSubscription?.isActive}
      />
    </div>
  );
};
