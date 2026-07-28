'use client';

import { ClerkLoaded, ClerkLoading, UserButton } from '@clerk/nextjs';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { ROUTES } from '@/lib/routes';
import { cn } from '@/lib/utils';

import { ThemeToggle } from '../element/theme-toggle';
import { Loading } from '../skeleton/Loading';
import { SidebarItem } from './sidebar-item';

const sidebarItems = [
  { label: 'Dashboard', iconSrc: '/learn.svg', href: '/learn' },
  { label: 'Leaderboard', iconSrc: '/leaderboard.svg', href: '/leaderboard' },
  { label: 'Quests', iconSrc: '/quests.svg', href: '/quests' },
  { label: 'Shop', iconSrc: '/shop.svg', href: '/shop' },
];

type Props = {
  className?: string;
};

export const Sidebar = ({ className }: Props) => {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        'left-0 top-0 flex h-full flex-col border-r bg-sidebar px-4 text-sidebar-foreground lg:fixed lg:w-72',
        className
      )}
    >
      <Link
        href={ROUTES.LEARN}
        className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="flex items-center gap-x-3 px-3 pb-7 pt-7">
          <Image src={'/mascot.svg'} alt="Mascot" width={40} height={40} />
          <h1 className="font-heading text-2xl font-bold tracking-tight text-secondary">Lingo</h1>
        </div>
      </Link>
      <nav aria-label="Main navigation" className="flex flex-1 flex-col gap-y-2 overflow-y-auto">
        {sidebarItems.map((item) => (
          <SidebarItem
            key={item.href}
            label={item.label}
            iconSrc={item.iconSrc}
            href={item.href}
            isActive={pathname === item.href}
          />
        ))}
      </nav>
      <div className="flex items-center justify-between border-t py-4 pl-3">
        <ClerkLoading>
          <Loading />
        </ClerkLoading>
        <ClerkLoaded>
          <UserButton />
        </ClerkLoaded>
        <ThemeToggle />
      </div>
    </aside>
  );
};
