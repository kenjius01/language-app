import { Award, CheckCircle2, Clock3, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ROUTES } from '@/lib/routes';
type Props = {
  correct: number;
  incorrect: number;
  elapsedSeconds: number;
  xp: number;
  words: string[];
  mistakes: string[];
  onRestart: () => void;
  nextLessonId: number | null;
};
export function LessonSummary({
  correct,
  incorrect,
  elapsedSeconds,
  xp,
  words,
  mistakes,
  onRestart,
  nextLessonId,
}: Props) {
  const total = correct + incorrect;
  const accuracy = total ? Math.round((correct / total) * 100) : 0;
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col justify-center gap-6 px-4 py-10">
      <div className="text-center">
        <div className="mx-auto mb-4 grid size-16 place-items-center rounded-3xl bg-secondary/15 text-secondary">
          <Sparkles className="size-8" />
        </div>
        <h1 className="font-heading text-3xl font-bold">Lesson complete!</h1>
        <p className="mt-2 text-muted-foreground">
          You kept going, checked your answers, and finished strong.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Metric icon={<Award />} label="XP earned" value={xp} />
        <Metric icon={<CheckCircle2 />} label="Accuracy" value={`${accuracy}%`} />
        <Metric
          icon={<Clock3 />}
          label="Time"
          value={`${Math.floor(elapsedSeconds / 60)}m ${elapsedSeconds % 60}s`}
        />
        <Metric icon={<XCircle />} label="Mistakes" value={incorrect} />
      </div>
      <Card>
        <CardContent className="grid gap-5 p-5 sm:grid-cols-2">
          <List
            title="Words encountered"
            items={words}
            empty="No vocabulary captured in this lesson."
          />
          <List title="Review next" items={mistakes} empty="Nothing to review — excellent work." />
        </CardContent>
      </Card>
      <div className="grid gap-3 sm:grid-cols-3">
        <Button variant="outline" onClick={onRestart}>
          <RotateCcw /> Practice again
        </Button>
        {mistakes.length > 0 && (
          <Button variant="primaryOutline" onClick={onRestart}>
            Review mistakes
          </Button>
        )}
        <Button asChild variant="secondary">
          <Link href={ROUTES.LEARN}>Continue to dashboard</Link>
        </Button>
        {nextLessonId && (
          <Button asChild className="sm:col-start-3">
            <Link href={ROUTES.LESSON_DETAIL(nextLessonId)}>Next lesson</Link>
          </Button>
        )}
      </div>
    </main>
  );
}
function Metric({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <Card size="sm">
      <CardContent className="p-4">
        <div className="mb-3 text-primary [&>svg]:size-5">{icon}</div>
        <p className="text-xl font-bold">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </CardContent>
    </Card>
  );
}
function List({ title, items, empty }: { title: string; items: string[]; empty: string }) {
  return (
    <section>
      <h2 className="font-semibold">{title}</h2>
      {items.length ? (
        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
          {[...new Set(items)].map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">{empty}</p>
      )}
    </section>
  );
}
