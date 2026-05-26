'use server';

import { auth, currentUser } from '@clerk/nextjs/server';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

import db from '@/db/drizzle';
import { getCourseById, getUserProgress } from '@/db/queries';
import { userProgress } from '@/db/schema';
import { ROUTES } from '@/lib/routes';

export const upsertUserProgress = async (courseId: number) => {
  const { userId } = await auth();
  const user = await currentUser();
  const userName = [user?.firstName, user?.lastName].filter(Boolean).join(' ') || 'User';
  const userImageSrc = user?.imageUrl || '/mascot.svg';

  if (!userId || !user) {
    throw new Error('Unauthorized');
  }

  const course = await getCourseById(courseId);
  if (!course) {
    console.error(`[upsertUserProgress] Course not found for courseId: ${courseId}`);
    throw new Error(`Course not found (courseId: ${courseId})`);
  }
  //   if (!course.units.length || !course.units[0].lessons.length) {
  //     throw new Error('Course has no content');
  //   }

  const existingProgress = await getUserProgress();

  if (existingProgress) {
    await db
      .update(userProgress)
      .set({
        activeCourseId: courseId,
        userName,
        userImageSrc,
      })
      .where(eq(userProgress.userId, userId));

    revalidatePath(ROUTES.COURSES);
    return;
  }

  await db.insert(userProgress).values({
    userId,
    activeCourseId: courseId,
    userName,
    userImageSrc,
  });
};
