import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

import { ExerciseProps } from './exercise-types';

export function TextResponse({
  exercise,
  response,
  onChange,
  disabled,
  multiline = false,
}: ExerciseProps & { multiline?: boolean }) {
  const value = typeof response === 'string' ? response : '';
  const props = {
    value,
    disabled,
    placeholder: exercise.hint ?? 'Type your answer…',
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(event.target.value),
    'aria-label': 'Your answer',
  };
  return multiline ? (
    <Textarea {...props} className="min-h-36 resize-y" />
  ) : (
    <Input {...props} autoComplete="off" />
  );
}
