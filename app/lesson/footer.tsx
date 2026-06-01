import { CheckCircle, XCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useKey, useMedia } from 'react-use';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/routes';
import { ChallengeStatus } from '@/lib/types';
import { cn } from '@/lib/utils';

type Props = {
  disabled?: boolean;
  status: ChallengeStatus;
  onCheck: () => void;
  lessonId?: number;
};

export const Footer = ({ disabled, status, onCheck, lessonId }: Props) => {
  useKey('Enter', onCheck, {}, [onCheck]);
  const isMobile = useMedia('(max-width: 1024px)');
  const router = useRouter();
  return (
    <footer
      className={cn(
        'lg:h-35 h-25 border-t-2',
        status === 'correct' && 'bg-green-100 border-transparent',
        status === 'incorrect' && 'bg-rose-100 border-transparent'
      )}
    >
      <div className="max-w-285 h-full mx-auto flex items-center justify-between px-6 lg:px-10">
        {status === 'correct' && (
          <div className="text-green-500 font-bold text-base lg:text-2xl flex items-center">
            <CheckCircle className="h-6 w-6 lg:h-10 lg:w-10 mr-4" />
            Nicely done!
          </div>
        )}
        {status === 'incorrect' && (
          <div className="text-rose-500 font-bold text-base lg:text-2xl flex items-center">
            <XCircle className="h-6 w-6 lg:h-10 lg:w-10 mr-4" />
            Try again!
          </div>
        )}
        {status === 'completed' && (
          <Button
            size={isMobile ? 'sm' : 'lg'}
            onClick={() => router.push(ROUTES.LESSON_DETAIL(lessonId || ''))}
          >
            Continue
          </Button>
        )}
        <Button
          onClick={onCheck}
          disabled={disabled}
          className="ml-auto"
          size={isMobile ? 'sm' : 'lg'}
          variant={status === 'incorrect' ? 'danger' : 'secondary'}
        >
          {status === 'none' && 'Check'}
          {status === 'correct' && 'Next'}
          {status === 'incorrect' && 'Retry'}
          {status === 'completed' && 'Continue'}
        </Button>
      </div>
    </footer>
  );
};
