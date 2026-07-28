import { MessageCircle } from 'lucide-react';

import { ChoiceGrid } from './choice-grid';
import { ExerciseProps } from './exercise-types';
export function Conversation(props: ExerciseProps) {
  return (
    <div className="space-y-4">
      <div className="flex gap-3 rounded-2xl bg-muted p-4">
        <MessageCircle className="text-primary" />
        <p>{props.exercise.question}</p>
      </div>
      <ChoiceGrid {...props} />
    </div>
  );
}
