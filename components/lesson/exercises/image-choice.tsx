import { ChoiceGrid } from './choice-grid';
import { ExerciseProps } from './exercise-types';
export function ImageChoice(props: ExerciseProps) {
  return <ChoiceGrid {...props} images />;
}
