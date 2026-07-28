import { AlertTriangle, BookOpen, RefreshCw } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

type EmptyStateProps = {
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  compact?: boolean;
};

export function EmptyState({ title, description, icon, action, compact }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex w-full flex-col items-center justify-center rounded-2xl border border-dashed bg-muted/35 px-5 text-center',
        compact ? 'min-h-32 py-6' : 'min-h-64 py-10'
      )}
    >
      <div className="mb-3 grid size-11 place-items-center rounded-2xl bg-background text-muted-foreground shadow-sm ring-1 ring-border">
        {icon ?? <BookOpen aria-hidden="true" className="size-5" />}
      </div>
      <h3 className="font-heading text-base font-semibold">{title}</h3>
      <p className="mt-1 max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

type ErrorStateProps = {
  title?: string;
  description?: string;
  onRetry?: () => void;
};

export function ErrorState({
  title = 'We could not load this page',
  description = 'Your progress is safe. Check your connection and try again.',
  onRetry,
}: ErrorStateProps) {
  return (
    <Card className="mx-auto w-full max-w-xl border-danger/20 bg-card/95">
      <CardContent className="flex flex-col items-center px-6 py-10 text-center">
        <div className="mb-4 grid size-12 place-items-center rounded-2xl bg-danger/10 text-danger">
          <AlertTriangle aria-hidden="true" />
        </div>
        <h2 className="font-heading text-xl font-semibold">{title}</h2>
        <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
        {onRetry && (
          <Button className="mt-6" onClick={onRetry}>
            <RefreshCw aria-hidden="true" />
            Try again
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6" aria-label="Loading dashboard" aria-busy="true">
      <div className="space-y-3">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-10 w-3/4 max-w-md" />
        <Skeleton className="h-5 w-full max-w-xl" />
      </div>
      <Skeleton className="h-48 w-full rounded-3xl" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-28 rounded-2xl" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Skeleton className="h-72 rounded-2xl" />
        <Skeleton className="h-72 rounded-2xl" />
      </div>
    </div>
  );
}
