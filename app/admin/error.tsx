'use client';
import { ErrorState } from '@/components/element/page-state';
export default function Error({
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <div className="flex min-h-dvh items-center bg-muted/30 p-6">
      <div className="mx-auto w-full max-w-xl">
        <ErrorState
          title="Admin workspace could not load"
          description="The content workspace hit an unexpected error. Your data is safe—try loading it again."
          onRetry={unstable_retry}
        />
      </div>
    </div>
  );
}
