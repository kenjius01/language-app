import { InfinityIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { ROUTES } from '@/lib/routes';
import { Course } from '@/lib/types';

import { Button } from '../ui/button';

type Props = {
  activeCourse: Course;
  hearts: number;
  points: number;
  hasActiveSubscription: boolean;
};

export const UserProgress = ({ activeCourse, hearts, points, hasActiveSubscription }: Props) => {
  return (
    <div className="flex w-full items-center justify-between gap-1 rounded-2xl border bg-card p-2 shadow-sm">
      <Link href={ROUTES.COURSES}>
        <Button variant="ghost" size="icon" aria-label={`Change course from ${activeCourse.title}`}>
          {activeCourse && (
            <Image
              loading="eager"
              src={activeCourse.imageSrc}
              alt={activeCourse.title}
              width={32}
              height={32}
              className="rounded-lg border"
            />
          )}
        </Button>
      </Link>
      <Link href={ROUTES.SHOP}>
        <Button variant="ghost" className="text-warning" aria-label={`${points} total XP`}>
          <Image src="/points.svg" alt="Points" width={28} height={28} className="mr-2" />
          {points}
        </Button>
      </Link>
      <Link href={ROUTES.SHOP}>
        <Button variant="ghost" className="text-danger" aria-label={`${hearts} hearts`}>
          <Image src="/heart.svg" alt="Hearts" width={22} height={22} className="mr-2" />
          {hasActiveSubscription ? <InfinityIcon className="h-4 w-4 stroke-3" /> : hearts}
        </Button>
      </Link>
    </div>
  );
};
