import Image from 'next/image';
import { useCallback } from 'react';
import { useAudio, useKey } from 'react-use';

import { ChallengeStatus, ChallengeType } from '@/lib/types';
import { cn } from '@/lib/utils';

type Props = {
  id: number;
  text: string;
  imageSrc: string | null;
  shortcut: string;
  selected: boolean;
  status?: ChallengeStatus;
  onClick: () => void;
  disabled: boolean;
  audioSrc: string | null;
  type: ChallengeType;
};

export const Card = ({
  id,
  text,
  imageSrc,
  shortcut,
  selected,
  status,
  onClick,
  disabled,
  audioSrc,
  type,
}: Props) => {
  const [audio, _, controls] = useAudio({ src: audioSrc || '' });
  const handleClick = useCallback(() => {
    if (disabled) return;
    controls.play();
    onClick();
  }, [controls, disabled, onClick]);

  useKey(shortcut, handleClick, {}, [handleClick]);

  return (
    <div
      onClick={handleClick}
      className={cn(
        'h-full border-2 rounded-xl border-b-4 hover:bg-black/5 p-4 lg:p-6 cursor-pointer active:border-b-2',
        selected && 'border-sky-400 bg-sky-200 hover:bg-sky-100',
        selected && status === 'correct' && 'border-green-400 bg-green-200 hover:bg-green-100',
        selected && status === 'incorrect' && 'border-rose-400 bg-rose-200 hover:bg-rose-100',
        disabled && 'cursor-not-allowed pointer-events-none opacity-50 hover:bg-transparent',
        type === 'ASSIST' && 'lg:p-3 w-full'
      )}
    >
      {audio}
      {imageSrc && (
        <div className="relative aspect-square mb-4 max-h-20 lg:max-h-37.5 w-full">
          <Image src={imageSrc} alt={text} fill />
        </div>
      )}
      <div
        className={cn('flex items-center justify-between', type === 'ASSIST' && 'flex-row-reverse')}
      >
        {type === 'ASSIST' && <div />}
        <p
          className={cn(
            'text-neutral-600 text-sm lg:text-base',
            selected && 'text-sky-500',
            selected && status === 'correct' && 'text-green-500',
            selected && status === 'incorrect' && 'text-rose-500'
          )}
        >
          {text}
        </p>
        <div
          className={cn(
            'lg:w-7.5 lg:h-7.5 w-5 h-5 border-2 flex items-center justify-center rounded-lg text-neutral-400 lg:text-[15px] text-xs font-semibold',
            selected && 'border-sky-500 text-sky-500',
            selected && status === 'correct' && 'border-green-500 text-green-500',
            selected && status === 'incorrect' && 'border-rose-500 text-rose-500'
          )}
        >
          {shortcut}
        </div>
      </div>
    </div>
  );
};
