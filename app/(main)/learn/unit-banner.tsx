import { NotebookText } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/routes';

type Props = {
  title: string;
  description: string;
};

export const UnitBanner = ({ title, description }: Props) => {
  return (
    <div className="flex w-full items-center justify-between rounded-xl bg-secondary p-5 text-secondary-foreground">
      <div className="space-y-2">
        <h3 className="text-2xl font-bold">{title}</h3>
        <p className="text-lg">{description}</p>
      </div>
      <Button
        asChild
        size="lg"
        variant="secondary"
        className="hidden bg-background/15 text-secondary-foreground hover:bg-background/25 lg:flex"
      >
        <Link href={ROUTES.LESSON}>
          <NotebookText className="mr-2" />
          Continue
        </Link>
      </Button>
    </div>
  );
};
