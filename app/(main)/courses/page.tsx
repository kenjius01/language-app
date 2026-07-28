import { getCourses, getUserProgress } from '@/db/queries';

import { List } from './list';

const CoursesPage = async () => {
  const [userProgress, courses] = await Promise.all([getUserProgress(), getCourses()]);

  return (
    <div className="mx-auto h-full w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold text-primary">Course library</p>
      <h1 className="mt-1 font-heading text-3xl font-bold tracking-tight">Choose your language</h1>
      <p className="mt-2 text-muted-foreground">
        Select a course to start learning or continue your progress.
      </p>
      {courses.length > 0 ? (
        <List courses={courses} activeCourseId={userProgress?.activeCourseId} />
      ) : (
        <div className="mt-8">
          <EmptyState
            title="No courses available"
            description="Courses will appear here once they have been published."
            icon={<Languages />}
          />
        </div>
      )}
    </div>
  );
};

export default CoursesPage;
import { Languages } from 'lucide-react';

import { EmptyState } from '@/components/element/page-state';
