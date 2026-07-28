'use client';

import { useEffect } from 'react';

import { ErrorState } from '@/components/element/page-state';

export default function MainError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-7xl items-center px-4 py-10 sm:px-6 lg:px-8">
      <ErrorState onRetry={unstable_retry} />
    </div>
  );
}
