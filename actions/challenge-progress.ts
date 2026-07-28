'use server';

import { auth } from '@clerk/nextjs/server';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

import db from '@/db/drizzle';
import { getUserProgress, getUserSubscription } from '@/db/queries';
import { challengeProgress, userProgress } from '@/db/schema';
import { ROUTES } from '@/lib/routes';

// ==========================================
//  PRIVATE HELPERS (Hàm dùng chung nội bộ)
// ==========================================

// 1. Gom các paths cần làm mới cache
const revalidateChallengePaths = (lessonId: number) => {
  revalidatePath(ROUTES.LEARN);
  revalidatePath(ROUTES.LESSON);
  revalidatePath(ROUTES.QUESTS);
  revalidatePath(ROUTES.LEADERBOARD);
  revalidatePath(ROUTES.LESSON_DETAIL(lessonId));
};

// 2. Gom toàn bộ logic check Auth, Fetch DB song song & Validate dữ liệu
const getValidatedData = async (challengeId: number) => {
  const { userId } = await auth();
  if (!userId) throw new Error('Unauthorized');

  const [currentUserProgress, userSubscription, challenge, existingChallengeProgress] =
    await Promise.all([
      getUserProgress(),
      getUserSubscription(),
      db.query.challenges.findFirst({
        where: (c, { eq }) => eq(c.id, challengeId),
      }),
      db.query.challengeProgress.findFirst({
        where: (cp, { and, eq }) => and(eq(cp.userId, userId), eq(cp.challengeId, challengeId)),
      }),
    ]);

  if (!currentUserProgress) throw new Error('User progress not found');
  if (!challenge) throw new Error('Challenge not found');

  return {
    userId,
    currentUserProgress,
    userSubscription,
    challenge,
    existingChallengeProgress,
    isPractice: !!existingChallengeProgress,
  };
};

// ==========================================
//  SERVER ACTIONS (Các hàm export chính)
// ==========================================

export const upsertChallengeProgress = async (challengeId: number) => {
  // Dùng helper để lấy data sạch
  const {
    userId,
    currentUserProgress,
    userSubscription,
    challenge,
    existingChallengeProgress,
    isPractice,
  } = await getValidatedData(challengeId);

  if (currentUserProgress.hearts <= 0 && !isPractice && !userSubscription?.isActive) {
    return { error: 'hearts' };
  }

  if (isPractice) {
    await db.batch([
      db
        .update(challengeProgress)
        .set({ completed: true })
        .where(eq(challengeProgress.id, existingChallengeProgress!.id)),
      db
        .update(userProgress)
        .set({
          hearts: Math.min(currentUserProgress.hearts + 1, 5),
          points: currentUserProgress.points + 10,
        })
        .where(eq(userProgress.userId, userId)),
    ]);
  } else {
    await db.batch([
      db.insert(challengeProgress).values({ userId, challengeId, completed: true }),
      db
        .update(userProgress)
        .set({ points: currentUserProgress.points + 10 })
        .where(eq(userProgress.userId, userId)),
    ]);
  }

  revalidateChallengePaths(challenge.lessonId);
  return { awardedPoints: 10, heartDelta: isPractice ? 1 : 0 };
};

export const reduceHeart = async (challengeId: number) => {
  const { userId, currentUserProgress, challenge, isPractice, userSubscription } =
    await getValidatedData(challengeId);

  if (isPractice) return { error: 'practice' };
  if (currentUserProgress.hearts <= 0 && !userSubscription?.isActive) return { error: 'hearts' };
  if (userSubscription?.isActive) return { error: 'subscription' };

  await db
    .update(userProgress)
    .set({ hearts: Math.max(currentUserProgress.hearts - 1, 0) })
    .where(eq(userProgress.userId, userId));

  revalidateChallengePaths(challenge.lessonId);
  return { heartDelta: -1 };
};
