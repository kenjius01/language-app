import { ExerciseProps } from './exercise-types';
import { TextResponse } from './text-response';
export function FreeWriting(props: ExerciseProps) {
  return <TextResponse {...props} multiline />;
}
