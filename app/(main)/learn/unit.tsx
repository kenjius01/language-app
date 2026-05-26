import { lessons, units } from '@/db/schema';

import { LessonButton } from './lesson-button.';
import { UnitBanner } from './unit-banner';

type Props = {
  id: number;
  order: number;
  title: string;
  description: string;
  lessons: (typeof lessons.$inferSelect & {
    completed: boolean;
  })[];
  activeLesson:
    | (typeof lessons.$inferSelect & {
        unit: typeof units.$inferSelect;
      })
    | undefined;
  activeLessonPercentage: number;
};

export const Unit = ({
  id,
  order,
  title,
  description,
  lessons,
  activeLesson,
  activeLessonPercentage,
}: Props) => {
  const totalLessons = lessons.length - 1;
  return (
    <div className="rounded-lg border border-gray-300 p-4">
      <UnitBanner title={title} description={description} />
      <div className="flex items-center flex-col relative">
        {lessons.map((lesson, index) => {
          const isCurrent = lesson.id === activeLesson?.id;
          const isLocked = !lesson.completed && !isCurrent;
          return (
            <LessonButton
              id={lesson.id}
              index={index}
              isCurrent={isCurrent}
              isLocked={isLocked}
              totalCount={totalLessons}
              percentage={activeLessonPercentage}
              key={lesson.id}
            />
          );
        })}
      </div>
    </div>
  );
};
