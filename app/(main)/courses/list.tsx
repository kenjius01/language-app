'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toast } from 'sonner';

import { upsertUserProgress } from '@/actions/user-progress';
import { courses, userProgress } from '@/db/schema';
import { ROUTES } from '@/lib/routes';

import { Card } from './card';

type Props = {
  courses: (typeof courses.$inferSelect)[];
  activeCourseId?: (typeof userProgress.$inferSelect)['activeCourseId'];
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
    <div className="pt-6 grid grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-4">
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
