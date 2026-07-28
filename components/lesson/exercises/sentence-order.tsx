import { Button } from '@/components/ui/button';

import { ExerciseProps } from './exercise-types';

export function SentenceOrder({ exercise, response, onChange, disabled }: ExerciseProps) {
  const words = Array.isArray(response) ? response.map(String) : [];
  const available = exercise.challengeOptions
    .map((option) => option.text)
    .filter((word) => !words.includes(word));
  return (
    <div className="space-y-4">
      <div className="flex min-h-16 flex-wrap gap-2 rounded-2xl border border-dashed p-3">
        {words.map((word) => (
          <Button
            key={word}
            type="button"
            variant="primaryOutline"
            disabled={disabled}
            onClick={() => onChange(words.filter((item) => item !== word))}
          >
            {word}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {available.map((word) => (
          <Button
            key={word}
            type="button"
            variant="outline"
            disabled={disabled}
            onClick={() => onChange([...words, word])}
          >
            {word}
          </Button>
        ))}
      </div>
    </div>
  );
}
