import { ChallengeWithOptions, ExerciseResponse } from '@/lib/types';

export type ExerciseProps = {
  exercise: ChallengeWithOptions;
  response: ExerciseResponse;
  onChange: (response: ExerciseResponse) => void;
  disabled: boolean;
};
