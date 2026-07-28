import { InfinityIcon, X } from 'lucide-react';
import Image from 'next/image';

import { Progress } from '@/components/ui/progress';
import { useExitModal } from '@/store/use-exit-modal';

type Props = {
  hearts: number;
  percentage: number;
  hasActiveSubscription: boolean;
  current: number;
  total: number;
};

export const Header = ({ hearts, percentage, hasActiveSubscription, current, total }: Props) => {
  const { onOpen } = useExitModal();
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:gap-6 sm:px-8">
      <button
        type="button"
        aria-label="Exit lesson"
        onClick={onOpen}
        className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <X />
      </button>
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex justify-between text-xs font-semibold text-muted-foreground">
          <span>
            Question {current} of {total}
          </span>
          <span>{Math.round(percentage)}%</span>
        </div>
        <Progress value={percentage} />
      </div>
      <div className="flex items-center font-bold text-danger">
        <Image src="/heart.svg" width={28} height={28} alt="heart" className="mr-2" />
        {hasActiveSubscription ? <InfinityIcon className="h-6 w-6 stroke-3 shrink-0" /> : hearts}
      </div>
    </header>
  );
};
