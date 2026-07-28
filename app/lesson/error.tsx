'use client';
import { ErrorState } from '@/components/element/page-state';
export default function Error({
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <div className="flex min-h-dvh items-center px-4">
      <ErrorState
        title="The lesson paused unexpectedly"
        description="Your completed answers are safe. Try loading the lesson again."
        onRetry={unstable_retry}
      />
    </div>
  );
}
