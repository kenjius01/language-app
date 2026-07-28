import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/routes';

type Props = {
  title: string;
};
export const Header = ({ title }: Props) => {
  return (
    <div className="sticky top-16 z-20 mb-5 flex items-center justify-between border-b bg-background/90 py-3 text-muted-foreground backdrop-blur-xl lg:top-0">
      <Button asChild variant="ghost" size="icon">
        <Link href={ROUTES.COURSES} aria-label="Change language course">
          <ArrowLeft className="size-5" />
        </Link>
      </Button>
      <h2 className="font-heading text-lg font-bold text-foreground">{title}</h2>
      <div className="size-10" aria-hidden="true" />
    </div>
  );
};
