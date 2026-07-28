import { ChoiceGrid } from './choice-grid';
import { ExerciseProps } from './exercise-types';
export function MultiSelect(props: ExerciseProps) {
  return <ChoiceGrid {...props} multiple />;
}
