import { ChoiceGrid } from './choice-grid';
import { ExerciseProps } from './exercise-types';
export function MultipleChoice(props: ExerciseProps) {
  return <ChoiceGrid {...props} />;
}
