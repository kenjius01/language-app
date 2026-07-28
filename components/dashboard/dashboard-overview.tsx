import {
  Award,
  BookOpenCheck,
  CalendarDays,
  Clock3,
  Flame,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { EmptyState } from '@/components/element/page-state';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { ROUTES } from '@/lib/routes';

type LeaderboardUser = {
  userId: string;
  userName: string;
  userImageSrc: string;
  points: number;
};

type DashboardOverviewProps = {
  greeting: string;
  userName: string;
  course: { title: string; imageSrc: string };
  points: number;
  hearts: number;
  completedLessons: number;
  totalLessons: number;
  overallPercentage: number;
  nextLesson: { id: number; title: string; unitTitle: string } | null;
  nextLessonPercentage: number;
  leaderboard: LeaderboardUser[];
};

const unavailableStats = [
  { label: 'Daily streak', icon: Flame },
  { label: 'XP today', icon: Zap },
  { label: 'Study time', icon: Clock3 },
];

export function DashboardOverview({
  greeting,
  userName,
  course,
  points,
  hearts,
  completedLessons,
  totalLessons,
  overallPercentage,
  nextLesson,
  nextLessonPercentage,
  leaderboard,
}: DashboardOverviewProps) {
  const firstName = userName.trim().split(/\s+/)[0] || 'learner';

  return (
    <section aria-labelledby="dashboard-heading" className="space-y-5 sm:space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1 text-sm font-semibold text-primary">
            {greeting}, {firstName}
          </p>
          <h1
            id="dashboard-heading"
            className="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Keep your momentum going
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Pick up where you left off and make one meaningful step today.
          </p>
        </div>
        <Badge variant="outline" className="h-7 gap-1.5 self-start px-3 sm:self-auto">
          <Zap aria-hidden="true" /> {points.toLocaleString()} total XP
        </Badge>
      </div>

      <Card className="relative overflow-hidden border-primary/20 bg-linear-to-br from-primary/12 via-card to-secondary/10">
        <div className="absolute -right-12 -top-12 size-48 rounded-full bg-primary/10 blur-3xl" />
        <CardContent className="relative grid gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex min-w-0 items-start gap-4">
            <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-background shadow-sm ring-1 ring-border sm:size-20">
              <Image src={course.imageSrc} alt="" width={56} height={56} className="rounded-xl" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                Current course
              </p>
              <h2 className="mt-1 truncate font-heading text-2xl font-bold">{course.title}</h2>
              <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                <span className="font-semibold">Overall progress</span>
                <span className="text-muted-foreground">
                  {completedLessons}/{totalLessons} lessons
                </span>
              </div>
              <Progress value={overallPercentage} className="mt-2 h-2.5" />
            </div>
          </div>
          {nextLesson ? (
            <Button asChild size="lg" className="w-full gap-2 sm:w-auto">
              <Link href={ROUTES.LESSON_DETAIL(nextLesson.id)}>
                <Sparkles aria-hidden="true" /> Continue learning
              </Link>
            </Button>
          ) : (
            <Badge variant="success" className="h-8 px-3">
              Course complete
            </Badge>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          label="Course progress"
          value={`${overallPercentage}%`}
          icon={<BookOpenCheck />}
        />
        <StatCard label="Hearts available" value={String(hearts)} icon={<Target />} />
        {unavailableStats.slice(0, 2).map(({ label, icon: Icon }) => (
          <UnavailableStat key={label} label={label} icon={<Icon />} />
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)]">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <CalendarDays className="size-5 text-primary" /> Last 7 days
              </CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">Daily learning activity</p>
            </div>
            <Badge variant="outline">Activity</Badge>
          </CardHeader>
          <CardContent>
            <div
              className="flex h-32 items-end gap-2 rounded-2xl bg-muted/35 p-4"
              aria-label="No activity history available"
            >
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                <div
                  key={day}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <div className="h-2 w-full max-w-10 rounded-full bg-border" />
                  <span className="text-[10px] font-semibold text-muted-foreground sm:text-xs">
                    {day}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Activity history will appear when timed sessions are available.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Trophy className="size-5 text-warning" /> Weekly leaders
            </CardTitle>
          </CardHeader>
          <CardContent>
            {leaderboard.length > 0 ? (
              <ol className="space-y-2">
                {leaderboard.slice(0, 3).map((learner, index) => (
                  <li
                    key={learner.userId}
                    className="flex items-center gap-3 rounded-xl p-2 hover:bg-muted/60"
                  >
                    <span className="w-5 text-center text-sm font-bold text-muted-foreground">
                      {index + 1}
                    </span>
                    <Avatar className="size-9 border">
                      <AvatarImage src={learner.userImageSrc} alt="" />
                      <AvatarFallback>{learner.userName.slice(0, 1).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <span className="min-w-0 flex-1 truncate font-semibold">
                      {learner.userName}
                    </span>
                    <span className="text-xs font-bold text-warning">{learner.points} XP</span>
                  </li>
                ))}
              </ol>
            ) : (
              <EmptyState
                compact
                title="No rankings yet"
                description="Learners will appear here after earning XP."
                icon={<Trophy />}
              />
            )}
            <Button asChild variant="ghost" className="mt-2 w-full">
              <Link href={ROUTES.LEADERBOARD}>View leaderboard</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="size-5 text-secondary" /> Daily goal
            </CardTitle>
          </CardHeader>
          <CardContent>
            <EmptyState
              compact
              title="Goal not configured"
              description="Daily progress requires activity timestamps and a saved goal."
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <RotateCcw className="size-5 text-primary" /> Skills to review
            </CardTitle>
          </CardHeader>
          <CardContent>
            <EmptyState
              compact
              title="Nothing queued"
              description="Review recommendations will appear when answer history is tracked."
            />
          </CardContent>
        </Card>
        <Card className="md:col-span-2 xl:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="size-5 text-warning" /> Recent milestone
            </CardTitle>
          </CardHeader>
          <CardContent>
            {completedLessons > 0 ? (
              <div className="flex min-h-32 items-center gap-4 rounded-2xl bg-warning/10 p-4">
                <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-warning/20 text-warning">
                  <Award />
                </div>
                <div>
                  <p className="font-semibold">
                    {completedLessons} {completedLessons === 1 ? 'lesson' : 'lessons'} completed
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    A real milestone from your course progress.
                  </p>
                </div>
              </div>
            ) : (
              <EmptyState
                compact
                title="Your first milestone awaits"
                description="Complete a lesson to start building your learning record."
                icon={<Award />}
              />
            )}
          </CardContent>
        </Card>
      </div>

      {nextLesson && (
        <Card className="border-secondary/20">
          <CardContent className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <Badge variant="success">Up next</Badge>
              <h2 className="mt-3 truncate font-heading text-xl font-bold">{nextLesson.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {nextLesson.unitTitle} · {nextLessonPercentage}% complete
              </p>
            </div>
            <Button asChild variant="secondary" className="w-full sm:w-auto">
              <Link href={ROUTES.LESSON_DETAIL(nextLesson.id)}>Start next lesson</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="sr-only">
        {unavailableStats[2].label} is not available because study sessions are not tracked yet.
      </div>
    </section>
  );
}

function StatCard({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <Card size="sm">
      <CardContent className="flex min-h-24 flex-col justify-between p-4">
        <div className="text-primary [&>svg]:size-5">{icon}</div>
        <div>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function UnavailableStat({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Card size="sm" className="cursor-help">
          <CardContent className="flex min-h-24 flex-col justify-between p-4">
            <div className="text-muted-foreground [&>svg]:size-5">{icon}</div>
            <div>
              <p className="text-2xl font-bold">—</p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          </CardContent>
        </Card>
      </TooltipTrigger>
      <TooltipContent>Available after activity tracking is added.</TooltipContent>
    </Tooltip>
  );
}
