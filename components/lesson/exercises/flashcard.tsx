'use client';
import { useState } from 'react';

import { Button } from '@/components/ui/button';

import { ExerciseProps } from './exercise-types';
export function Flashcard({ exercise, onChange, disabled }: ExerciseProps) {
  const [revealed, setRevealed] = useState(false);
  const answer = String(
    exercise.correctAnswer ?? exercise.challengeOptions.find((o) => o.correct)?.text ?? ''
  );
  return (
    <div className="space-y-4 text-center">
      <button
        type="button"
        className="min-h-52 w-full rounded-3xl border bg-card p-8 text-2xl font-bold shadow-sm"
        onClick={() => setRevealed(true)}
      >
        {revealed ? answer : exercise.question}
      </button>
      {revealed && (
        <div className="grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant="dangerOutline"
            disabled={disabled}
            onClick={() => onChange(false)}
          >
            Review again
          </Button>
          <Button
            type="button"
            variant="secondary"
            disabled={disabled}
            onClick={() => onChange(true)}
          >
            I knew it
          </Button>
        </div>
      )}
    </div>
  );
}
