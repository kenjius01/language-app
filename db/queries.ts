import { auth } from '@clerk/nextjs/server';
import { cache } from 'react';

import { DAY_IN_MS } from '@/lib/constant';

import db from './drizzle';

export const getUserProgress = cache(async () => {
  const { userId } = await auth();
  if (!userId) return null;
  const res = await db.query.userProgress.findFirst({
    where: (progress, { eq }) => eq(progress.userId, userId),
    with: {
      activeCourse: true,
    },
  });
  return res;
});

export const getUnits = cache(async () => {
  const userProgress = await getUserProgress();
  if (!userProgress?.activeCourseId) return [];
  const res = await db.query.units.findMany({
    where: (unit, { eq }) => eq(unit.courseId, userProgress.activeCourseId!),
    orderBy: (unit, { asc }) => asc(unit.order),
    with: {
      lessons: {
        orderBy: (lesson, { asc }) => asc(lesson.order),
        with: {
          challenges: {
            orderBy: (challenge, { asc }) => asc(challenge.order),
            with: {
              challengeProgress: {
                where: (cp, { eq }) => eq(cp.userId, userProgress.userId),
              },
            },
          },
        },
      },
    },
  });
  const normalizedRes = res.map((unit) => ({
    ...unit,
    lessons: unit.lessons.map((lesson) => ({
      ...lesson,
      completed:
        lesson.challenges.length > 0 &&
        lesson.challenges.every(
          (challenge) =>
            challenge.challengeProgress?.length > 0 &&
            challenge.challengeProgress.every((progress) => progress.completed)
        ),
    })),
  }));
  return normalizedRes;
});

export const getCourses = cache(async () => {
  const res = await db.query.courses.findMany();
  return res;
});

export const getCourseById = cache(async (courseId: number) => {
  const res = await db.query.courses.findFirst({
    where: (course, { eq }) => eq(course.id, courseId),
    with: {
      units: {
        orderBy: (unit, { asc }) => asc(unit.order),
        with: {
          lessons: {
            orderBy: (lesson, { asc }) => asc(lesson.order),
          },
        },
      },
    },
  });
  return res;
});

export const getCourseProgress = cache(async () => {
  const { userId } = await auth();
  const userProgress = await getUserProgress();
  if (!userId || !userProgress?.activeCourseId) return null;

  const unitsInactiveCourse = await db.query.units.findMany({
    where: (unit, { eq }) => eq(unit.courseId, userProgress.activeCourseId!),
    orderBy: (unit, { asc }) => asc(unit.order),
    with: {
      lessons: {
        orderBy: (lesson, { asc }) => asc(lesson.order),
        with: {
          unit: true,
          challenges: {
            orderBy: (challenge, { asc }) => asc(challenge.order),
            with: {
              challengeProgress: {
                where: (cp, { eq }) => eq(cp.userId, userId),
              },
            },
          },
        },
      },
    },
  });
  const firstUnCompletedLesson = unitsInactiveCourse
    .flatMap((unit) => unit.lessons)
    .find((lesson) =>
      lesson.challenges.some(
        (challenge) =>
          !challenge.challengeProgress ||
          challenge.challengeProgress.length === 0 ||
          challenge.challengeProgress.some((progress) => progress.completed === false)
      )
    );
  return {
    activeLesson: firstUnCompletedLesson,
    activeLessonId: firstUnCompletedLesson?.id,
  };
});

export const getLesson = cache(async (id?: number) => {
  const { userId } = await auth();
  if (!userId) return null;
  const courseProgress = !id ? await getCourseProgress() : null;
  const lessonId = id || courseProgress?.activeLessonId;
  if (!lessonId) return null;
  const res = await db.query.lessons.findFirst({
    where: (lesson, { eq }) => eq(lesson.id, lessonId),
    with: {
      challenges: {
        orderBy: (challenge, { asc }) => asc(challenge.order),
        with: {
          challengeOptions: true,
          challengeProgress: {
            where: (cp, { eq }) => eq(cp.userId, userId),
          },
        },
      },
    },
  });
  if (!res || !res.challenges) return null;
  const normalizedChallenges = res.challenges.map((challenge) => {
    const completed =
      challenge.challengeProgress &&
      challenge.challengeProgress.length > 0 &&
      challenge.challengeProgress.every((progress) => progress.completed);
    return {
      ...challenge,
      completed,
    };
  });
  return {
    ...res,
    challenges: normalizedChallenges,
  };
});

export const getLessonPercentage = cache(async (lessonId?: number) => {
  const courseProgress = !lessonId ? await getCourseProgress() : null;
  if (!courseProgress?.activeLessonId) return 0;

  const lesson = await getLesson(courseProgress?.activeLessonId);
  if (!lesson || !lesson.challenges || lesson.challenges.length === 0) return 0;

  const completedChallenges = lesson.challenges.filter((challenge) => challenge.completed).length;
  return Math.round((completedChallenges / lesson.challenges.length) * 100);
});

export const getUserSubscription = cache(async () => {
  const { userId } = await auth();
  if (!userId) return null;
  const res = await db.query.userSubscription.findFirst({
    where: (subscription, { eq }) => eq(subscription.userId, userId),
  });
  if (!res) return null;
  const isActive =
    res.stripePriceId && res.stripeCurrentPeriodEnd.getTime() + DAY_IN_MS > Date.now();
  return {
    ...res,
    isActive: !!isActive,
  };
});

export const getTopTenUsers = cache(async () => {
  const { userId } = await auth();

  if (!userId) {
    return [];
  }

  const data = await db.query.userProgress.findMany({
    orderBy: (userProgress, { desc }) => [desc(userProgress.points)],
    limit: 10,
    columns: {
      userId: true,
      userName: true,
      userImageSrc: true,
      points: true,
    },
  });

  return data;
});
