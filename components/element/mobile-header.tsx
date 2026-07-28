import Image from 'next/image';
import Link from 'next/link';

import { ROUTES } from '@/lib/routes';

import { MobileSidebarLazy } from './mobile-sidebar-lazy';
import { ThemeToggle } from './theme-toggle';

export const MobileHeader = () => {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b bg-background/90 px-4 backdrop-blur-xl lg:hidden">
      <MobileSidebarLazy />
      <Link href={ROUTES.LEARN} className="flex items-center gap-2 font-heading font-bold">
        <Image src="/mascot.svg" alt="" width={30} height={30} aria-hidden="true" />
        <span>Lingo</span>
      </Link>
      <ThemeToggle />
    </header>
  );
};
