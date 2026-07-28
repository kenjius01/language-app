import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div className="min-h-dvh bg-muted/30">
      <div className="h-16 border-b bg-card" />
      <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-8">
        <Skeleton className="h-64 rounded-3xl" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-44 rounded-3xl" />
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-[1.35fr_.65fr]">
          <Skeleton className="h-64 rounded-3xl" />
          <Skeleton className="h-64 rounded-3xl" />
        </div>
      </div>
    </div>
  );
}
