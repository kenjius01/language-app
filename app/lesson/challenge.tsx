import { ChallengeOption, ChallengeStatus, ChallengeType } from '@/lib/types';
import { cn } from '@/lib/utils';

import { Card } from './Card';

type Props = {
  options: ChallengeOption[];
  onSelect: (optionId: number) => void;
  status: ChallengeStatus;
  selectOption: number | null;
  disabled: boolean;
  type: ChallengeType;
};

export const Challenge = ({ options, onSelect, status, selectOption, disabled, type }: Props) => {
  return (
    <div
      className={cn(
        'grid gap-2',
        type === 'ASSIST' && 'grid-cols-1',
        type === 'SELECT' && 'grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(0,1fr))]'
      )}
    >
      {options.map((option, i) => (
        <Card
          key={option.id}
          id={option.id}
          text={option.text}
          imageSrc={option.imageSrc}
          shortcut={`${i + 1}`}
          selected={selectOption === option.id}
          status={status}
          onClick={() => onSelect(option.id)}
          disabled={disabled}
          audioSrc={option.audioSrc}
          type={type}
        />
      ))}
    </div>
  );
};
