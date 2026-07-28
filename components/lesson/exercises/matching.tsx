import { Button } from '@/components/ui/button';

import { ExerciseProps } from './exercise-types';

export function Matching({ exercise, response, onChange, disabled }: ExerciseProps) {
  const pairs = (
    exercise.correctAnswer &&
    typeof exercise.correctAnswer === 'object' &&
    !Array.isArray(exercise.correctAnswer)
      ? exercise.correctAnswer
      : {}
  ) as Record<string, string>;
  const answers =
    response && typeof response === 'object' && !Array.isArray(response)
      ? (response as Record<string, string>)
      : {};
  const choices = [...new Set(Object.values(pairs))];
  return (
    <div className="space-y-3">
      {Object.keys(pairs).map((left) => (
        <div key={left} className="grid gap-2 sm:grid-cols-[minmax(8rem,1fr)_2fr]">
          <div className="rounded-xl border bg-muted/50 p-3 font-semibold">{left}</div>
          <div className="flex flex-wrap gap-2">
            {choices.map((choice) => (
              <Button
                key={choice}
                type="button"
                variant={answers[left] === choice ? 'primaryOutline' : 'outline'}
                disabled={disabled}
                onClick={() => onChange({ ...answers, [left]: choice })}
              >
                {choice}
              </Button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
