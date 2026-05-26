export const ROUTES = {
  HOME: '/',
  COURSES: '/courses',
  LEARN: '/learn',
  LEADERBOARD: '/leaderboard',
  QUESTS: '/quests',
  SHOP: '/shop',
  PROFILE: '/profile',
  LESSON: '/lesson',

  COURSE_DETAIL: (courseId: string | number) => `/courses/${courseId}`,
  LESSON_DETAIL: (lessonId: string | number) => `/lesson/${lessonId}`,
} as const;
