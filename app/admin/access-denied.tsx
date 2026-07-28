import { ArrowLeft, ShieldAlert } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ROUTES } from '@/lib/routes';
export function AdminAccessDenied({ reason }: { reason: string }) {
  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-background p-4">
      <div className="pointer-events-none absolute -top-32 right-0 size-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-0 size-96 rounded-full bg-secondary/10 blur-3xl" />
      <Card className="relative w-full max-w-lg border-border/70 shadow-2xl shadow-slate-950/10">
        <CardContent className="flex flex-col items-center p-8 text-center sm:p-10">
          <div className="mb-5 grid size-16 place-items-center rounded-3xl bg-danger/10 text-danger ring-8 ring-danger/5">
            <ShieldAlert className="size-7" />
          </div>
          <p className="mb-2 text-xs font-bold tracking-[0.18em] text-primary uppercase">
            Lingo Studio
          </p>
          <h1 className="font-heading text-3xl font-bold">Admin access required</h1>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
            {reason === 'signed-out'
              ? 'Sign in before opening the administration workspace.'
              : 'Add role “admin” to Clerk public/private metadata, or include this account in ADMIN_USER_IDS or ADMIN_EMAILS.'}
          </p>
          <Button asChild className="mt-7">
            <Link href={ROUTES.HOME}>
              <ArrowLeft /> Back to Lingo
            </Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
