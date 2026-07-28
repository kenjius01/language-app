'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toast } from 'sonner';

import { upsertUserProgress } from '@/actions/user-progress';
import { ROUTES } from '@/lib/routes';
import { ActiveCourseId, CourseList } from '@/lib/types';

import { Card } from './card';

type Props = {
  courses: CourseList;
  activeCourseId?: ActiveCourseId;
};

export const List = ({ courses, activeCourseId }: Props) => {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const onClick = (courseId: number) => {
    if (pending) return;
    if (courseId === activeCourseId) return router.push(ROUTES.LEARN);
    startTransition(async () => {
      try {
        await upsertUserProgress(courseId);
        router.push(ROUTES.LEARN);
      } catch (err) {
        toast.error('Something went wrong!');
        console.error(err);
      }
    });
  };
  return (
    <div className="grid grid-cols-1 gap-4 pt-6 min-[420px]:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(210px,1fr))]">
      {courses.map((course) => (
        <Card
          key={course.id}
          id={course.id}
          title={course.title}
          imageSrc={course.imageSrc}
          onClick={() => onClick(course.id)}
          disabled={pending}
          isActive={course.id === activeCourseId}
        />
      ))}
    </div>
  );
};
