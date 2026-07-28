import { Volume2 } from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import { ExerciseProps } from './exercise-types';

export function ChoiceGrid({
  exercise,
  response,
  onChange,
  disabled,
  multiple = false,
  images = false,
}: ExerciseProps & { multiple?: boolean; images?: boolean }) {
  const selected: number[] =
    Array.isArray(response) && response.every((value) => typeof value === 'number')
      ? (response as number[])
      : typeof response === 'number'
        ? [response]
        : [];
  const choose = (id: number) =>
    onChange(
      multiple
        ? selected.includes(id)
          ? selected.filter((value) => value !== id)
          : [...selected, id]
        : id
    );
  return (
    <div
      className={cn(
        'grid gap-3',
        images ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
      )}
    >
      {exercise.challengeOptions.map((option, index) => (
        <Button
          key={option.id}
          type="button"
          variant={selected.includes(option.id) ? 'primaryOutline' : 'outline'}
          className={cn(
            'h-auto min-h-16 justify-start whitespace-normal p-3 text-left normal-case tracking-normal',
            images && 'flex-col'
          )}
          disabled={disabled}
          aria-pressed={selected.includes(option.id)}
          onClick={() => choose(option.id)}
        >
          {images && option.imageSrc && (
            <Image
              src={option.imageSrc}
              alt=""
              width={96}
              height={96}
              className="h-24 w-full rounded-xl object-contain"
            />
          )}
          {option.audioSrc && <Volume2 className="size-4 shrink-0" aria-hidden="true" />}
          <span className="flex-1">{option.text}</span>
          <kbd className="rounded-md border px-1.5 py-0.5 text-xs text-muted-foreground">
            {index + 1}
          </kbd>
        </Button>
      ))}
    </div>
  );
}
