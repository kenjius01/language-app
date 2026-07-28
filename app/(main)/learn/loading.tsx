import { DashboardSkeleton } from '@/components/element/page-state';

const Loading = () => {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <DashboardSkeleton />
    </div>
  );
};

export default Loading;
