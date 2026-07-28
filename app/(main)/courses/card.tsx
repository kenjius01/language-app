'use client';

import { Check } from 'lucide-react';
import Image from 'next/image';

import { cn } from '@/lib/utils';

type Props = {
  id: number;
  title: string;
  imageSrc: string;
  onClick: (id: number) => void;
  disabled: boolean;
  isActive: boolean;
};

export const Card = ({ id, title, imageSrc, onClick, disabled, isActive }: Props) => {
  return (
    <button
      type="button"
      onClick={() => onClick(id)}
      className={cn(
        'flex min-h-52 w-full cursor-pointer flex-col items-center justify-between rounded-2xl border bg-card p-4 pb-6 text-left shadow-sm transition-[background-color,border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/30 active:translate-y-0',
        isActive && 'border-primary/40 bg-primary/5',
        disabled && 'pointer-events-none opacity-50'
      )}
    >
      <div className="w-full flex items-center justify-end">
        {isActive && (
          <div className="flex items-center justify-center rounded-lg bg-secondary p-1.5">
            <Check className="text-white stroke-4 h-4 w-4" />
          </div>
        )}
      </div>
      <Image
        src={imageSrc}
        alt={title}
        height={70}
        width={93.33}
        className="rounded-xl border object-cover drop-shadow-md"
      />
      <p className="text-center font-bold text-foreground">{title}</p>
    </button>
  );
};
