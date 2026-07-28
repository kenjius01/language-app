import { ChallengeWithOptions, ExerciseResponse } from '@/lib/types';

const normalize = (value: string) =>
  value
    .trim()
    .toLocaleLowerCase()
    .replace(/[.,!?¿¡]/g, '')
    .replace(/\s+/g, ' ');

const sameArray = (left: Array<number | string>, right: Array<number | string>) =>
  left.length === right.length && left.every((value, index) => value === right[index]);

export function evaluateExercise(exercise: ChallengeWithOptions, response: ExerciseResponse) {
  const correctIds = exercise.challengeOptions
    .filter((option) => option.correct)
    .map((option) => option.id);
  const configured = exercise.correctAnswer;

  if (exercise.type === 'MULTI_SELECT') {
    return Array.isArray(response) && sameArray([...response].sort(), [...correctIds].sort());
  }
  if (exercise.type === 'MATCHING') {
    return JSON.stringify(response) === JSON.stringify(configured);
  }
  if (exercise.type === 'SENTENCE_ORDER') {
    return (
      Array.isArray(response) &&
      Array.isArray(configured) &&
      sameArray(response, configured as string[])
    );
  }
  if (
    ['FILL_BLANK', 'TRANSLATION', 'LISTEN_WRITE', 'SPEAKING', 'FREE_WRITING'].includes(
      exercise.type
    )
  ) {
    const answers = Array.isArray(configured) ? configured : [configured];
    return (
      typeof response === 'string' &&
      answers.some(
        (answer) => typeof answer === 'string' && normalize(response) === normalize(answer)
      )
    );
  }
  if (exercise.type === 'FLASHCARD') return response === true;
  return typeof response === 'number' && correctIds.includes(response);
}

export function getCorrectAnswerLabel(exercise: ChallengeWithOptions) {
  if (exercise.correctAnswer != null) {
    return Array.isArray(exercise.correctAnswer)
      ? exercise.correctAnswer.join(' ')
      : typeof exercise.correctAnswer === 'object'
        ? Object.entries(exercise.correctAnswer as Record<string, string>)
            .map(([a, b]) => `${a} → ${b}`)
            .join(', ')
        : String(exercise.correctAnswer);
  }
  return exercise.challengeOptions
    .filter((option) => option.correct)
    .map((option) => option.text)
    .join(', ');
}
