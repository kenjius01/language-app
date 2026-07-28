import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { quests } from '@/lib/constant';
import { ROUTES } from '@/lib/routes';

type Props = {
  points: number;
};

export const Quests = ({ points }: Props) => {
  return (
    <div className="space-y-4 rounded-2xl border bg-card p-4 shadow-sm">
      <div className="flex items-center justify-between w-full space-y-2">
        <h3 className="font-bold text-lg">Quests</h3>
        <Link href={ROUTES.QUESTS}>
          <Button size="sm" variant="primaryOutline">
            View all
          </Button>
        </Link>
      </div>
      <ul className="w-full space-y-4">
        {quests.map((quest) => {
          const progress = (points / quest.value) * 100;

          return (
            <li className="flex w-full items-center gap-x-3 pb-4" key={quest.title}>
              <Image src="/points.svg" alt="Points" width={40} height={40} />
              <div className="flex flex-col gap-y-2 w-full">
                <p className="text-sm font-bold text-foreground">{quest.title}</p>
                <Progress value={progress} className="h-2" />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
