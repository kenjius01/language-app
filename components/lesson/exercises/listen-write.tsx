import { AudioLines } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { ExerciseProps } from './exercise-types';
import { TextResponse } from './text-response';
export function ListenWrite(props: ExerciseProps) {
  const play = () => props.exercise.audioSrc && new Audio(props.exercise.audioSrc).play();
  return (
    <div className="space-y-5">
      <Button
        type="button"
        variant="primaryOutline"
        onClick={play}
        disabled={!props.exercise.audioSrc}
      >
        <AudioLines /> Play audio
      </Button>
      <TextResponse {...props} />
    </div>
  );
}
