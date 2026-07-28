import { ExerciseProps } from './exercise-types';
import { TextResponse } from './text-response';
export function Translation(props: ExerciseProps) {
  return <TextResponse {...props} multiline />;
}
