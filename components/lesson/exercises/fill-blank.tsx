import { ExerciseProps } from './exercise-types';
import { TextResponse } from './text-response';
export function FillBlank(props: ExerciseProps) {
  return <TextResponse {...props} />;
}
