import {
  challengeOptions,
  challenges,
  courses,
  lessons,
  units,
  userProgress,
  userSubscription,
} from '@/db/schema';

// Challenge Types
export type ChallengeStatus = 'correct' | 'incorrect' | 'none' | 'completed';
export type ChallengeType = (typeof challenges.$inferSelect)['type'];
export type Challenge = typeof challenges.$inferSelect;
export type ChallengeOption = typeof challengeOptions.$inferSelect;
export type ChallengeWithOptions = Challenge & {
  completed: boolean;
  challengeOptions: ChallengeOption[];
};
export type ExerciseResponse =
  | number
  | number[]
  | string
  | string[]
  | Record<string, string>
  | boolean
  | null;
export type UserSubscription = typeof userSubscription.$inferSelect & {
  isActive: boolean;
};

// Course Types
export type Course = typeof courses.$inferSelect;
export type CourseList = Course[];

// Unit Types
export type UnitData = typeof units.$inferSelect;
export type LessonData = typeof lessons.$inferSelect;
export type LessonWithCompletion = LessonData & {
  completed: boolean;
};
export type LessonWithUnit = LessonData & {
  unit: UnitData;
};

// User Progress Types
export type UserProgress = typeof userProgress.$inferSelect;
export type ActiveCourseId = UserProgress['activeCourseId'];
