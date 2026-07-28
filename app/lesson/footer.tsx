import { CheckCircle, XCircle } from 'lucide-react';
import { useKey } from 'react-use';

import { Button } from '@/components/ui/button';
import { ChallengeStatus } from '@/lib/types';
import { cn } from '@/lib/utils';

type Props = {
  disabled?: boolean;
  status: ChallengeStatus;
  onCheck: () => void;
  explanation?: string;
  onSkip?: () => void;
};

export const Footer = ({ disabled, status, onCheck, explanation, onSkip }: Props) => {
  useKey('Enter', onCheck, {}, [onCheck]);

  return (
    <footer
      className={cn(
        'min-h-28 border-t bg-card',
        status === 'correct' && 'border-success/30 bg-success/10',
        status === 'incorrect' && 'border-danger/30 bg-danger/10'
      )}
    >
      <div className="mx-auto flex min-h-28 max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:px-8">
        {status === 'correct' && (
          <div className="flex items-center font-bold text-success">
            <CheckCircle className="h-6 w-6 lg:h-10 lg:w-10 mr-4" />
            Nicely done!
          </div>
        )}
        {status === 'incorrect' && (
          <div className="flex items-center font-bold text-danger">
            <XCircle className="h-6 w-6 lg:h-10 lg:w-10 mr-4" />
            Try again!
          </div>
        )}
        {explanation && <p className="max-w-xl text-sm text-muted-foreground">{explanation}</p>}
        <div className="ml-auto flex w-full gap-2 sm:w-auto">
          {onSkip && status === 'none' && (
            <Button type="button" variant="ghost" onClick={onSkip}>
              Skip
            </Button>
          )}
          <Button
            onClick={onCheck}
            disabled={disabled}
            className="flex-1 sm:flex-none"
            size="lg"
            variant={status === 'incorrect' ? 'danger' : 'secondary'}
          >
            {status === 'none' && 'Check'}
            {status === 'correct' && 'Next'}
            {status === 'incorrect' && 'Retry'}
            {status === 'completed' && 'Continue'}
          </Button>
        </div>
      </div>
    </footer>
  );
};
