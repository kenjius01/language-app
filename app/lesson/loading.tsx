import { DashboardSkeleton } from '@/components/element/page-state';
export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10">
      <DashboardSkeleton />
    </div>
  );
}
