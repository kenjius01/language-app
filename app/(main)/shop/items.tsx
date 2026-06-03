'use client';
import Image from 'next/image';
import { useTransition } from 'react';
import { toast } from 'sonner';

import { refillHearts } from '@/actions/user-progress';
import { createStripeUrl } from '@/actions/user-subscription';
import { Button } from '@/components/ui/button';
import { POINTS_TO_REFILL } from '@/lib/constant';

type Props = {
  hearts: number;
  points: number;
  hasActiveSubscription: boolean;
};

export const Items = ({ hearts, points, hasActiveSubscription }: Props) => {
  const [pending, startTransition] = useTransition();
  const onRefillHearts = () => {
    if (pending) return;
    if (hearts === 5 || points < POINTS_TO_REFILL) return;
    startTransition(() => {
      refillHearts().catch((err) => {
        toast.error(err?.message || 'Something went wrong!');
      });
    });
  };

  const onUpgrade = () => {
    if (pending) return;
    startTransition(() => {
      createStripeUrl()
        .then((res) => {
          if (res.data) {
            window.location.href = res.data;
          }
        })
        .catch((err) => {
          toast.error(err?.message || 'Something went wrong!');
        });
    });
  };
  return (
    <ul className="w-full">
      <div className="flex items-center w-full p-4 gap-x-4 border-t-2">
        <Image src={'/heart.svg'} alt={'Heart'} width={60} height={60} className="" />
        <div className="flex-1">
          <p className="text-neutral-700 text-base lg:text-xl font-bold">Refill Hearts</p>
        </div>
        <Button
          onClick={onRefillHearts}
          disabled={pending || hearts === 5 || points < POINTS_TO_REFILL || hasActiveSubscription}
        >
          {hearts === 5 ? (
            'Full'
          ) : (
            <div className="flex items-center">
              <Image src={'/points.svg'} alt={'Points'} width={20} height={20} className="" />
              <p>{POINTS_TO_REFILL}</p>
            </div>
          )}
        </Button>
      </div>
      <div className="flex items-center w-full p-4 gap-x-4 border-t-2 pt-8">
        <Image src={'/unlimited.svg'} alt={'Pro'} width={60} height={60} className="" />
        <div className="flex-1">
          <p className="text-neutral-700 text-base lg:text-xl font-bold">Unlimited hearts</p>
        </div>
        <Button disabled={pending} onClick={onUpgrade}>
          {hasActiveSubscription ? 'Settings' : 'Upgrade'}
        </Button>
      </div>
    </ul>
  );
};
