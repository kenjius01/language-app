'use client';

import 'react-circular-progressbar/dist/styles.css';

import { Check, Crown, Star } from 'lucide-react';
import Link from 'next/link';
import { CircularProgressbarWithChildren } from 'react-circular-progressbar';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/routes';
import { cn } from '@/lib/utils';

type Props = {
  id: number;
  index: number;
  isCurrent?: boolean;
  isLocked?: boolean;
  totalCount: number;
  percentage: number;
};

export const LessonButton = ({ id, index, isCurrent, isLocked, totalCount, percentage }: Props) => {
  const cycleLength = 8;
  const cycleIndex = index % cycleLength;
  let indentationLevel;
  if (cycleIndex <= 2) {
    indentationLevel = cycleIndex;
  } else if (cycleIndex <= 4) {
    indentationLevel = 4 - cycleIndex;
  } else if (cycleIndex <= 6) {
    indentationLevel = 4 - cycleIndex;
  } else {
    indentationLevel = cycleIndex - cycleLength;
  }
  const rightPosition = indentationLevel * 40;
  const isFirst = index === 0;
  const isLast = index === totalCount;
  const isCompleted = !isCurrent && !isLocked;
  const Icon = isCompleted ? Check : isLast ? Crown : Star;
  const href = isCompleted ? ROUTES.LESSON_DETAIL(id) : ROUTES.LESSON;

  return (
    <Link
      href={href}
      aria-disabled={isLocked}
      style={{ pointerEvents: isLocked ? 'none' : 'auto' }}
    >
      <div
        className="relative"
        style={{
          right: `${rightPosition}px`,
          marginTop: isFirst && !isCompleted ? 60 : 24,
        }}
      >
        {isCurrent ? (
          <div className="h-25.5 w-25.5 relative">
            <div className="absolute -top-6 left-2.5 z-10 rounded-xl border-2 border-secondary/30 bg-card px-3 py-2.5 font-bold uppercase tracking-wide text-secondary shadow-sm motion-safe:animate-bounce">
              Start
              <div
                className="absolute left-1/2 -bottom-2 w-0 h-0 border-x-8 border-x-transparent 
              border-t-8 transform -translate-x-1/2"
              />
            </div>
            <CircularProgressbarWithChildren
              value={Number.isNaN(percentage) ? 0 : percentage}
              styles={{
                path: {
                  stroke: 'var(--secondary)',
                },
                trail: {
                  stroke: 'var(--muted)',
                },
              }}
            >
              <Button
                size="rounded"
                variant={isLocked ? 'locked' : 'secondary'}
                className="w-17.5 h-17.5 border-b-8"
              >
                <Icon
                  className={cn(
                    'size-10',
                    isLocked
                      ? 'fill-muted-foreground text-muted-foreground stroke-muted-foreground'
                      : 'text-primary-foreground fill-primary-foreground',
                    isCompleted && 'fill-none stroke-4'
                  )}
                />
              </Button>
            </CircularProgressbarWithChildren>
          </div>
        ) : (
          <Button
            size="rounded"
            variant={isLocked ? 'locked' : 'secondary'}
            className="w-17.5 h-17.5 border-b-8"
          >
            <Icon
              className={cn(
                'size-10',
                isLocked
                  ? 'fill-muted-foreground text-muted-foreground stroke-muted-foreground'
                  : 'text-primary-foreground fill-primary-foreground',
                isCompleted && 'fill-none stroke-4'
              )}
            />
          </Button>
        )}
      </div>
    </Link>
  );
};
