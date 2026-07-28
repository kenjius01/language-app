import { AudioLines } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { ChoiceGrid } from './choice-grid';
import { ExerciseProps } from './exercise-types';
export function ListenSelect(props: ExerciseProps) {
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
      <ChoiceGrid {...props} />
    </div>
  );
}
