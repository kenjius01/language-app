'use client';

import { ClerkLoaded, ClerkLoading, UserButton } from '@clerk/nextjs';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';

import { Loading } from '../skeleton/Loading';
import { SidebarItem } from './sidebar-item';

const sidebarItems = [
  { label: 'Learn', iconSrc: '/learn.svg', href: '/learn' },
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
        'left-0 top-0 flex h-full flex-col border-r-2 px-4 lg:fixed lg:w-64',
        className
      )}
    >
      <Link href="/">
        <div className="flex items-center gap-x-3 px-4 pb-7 pt-8">
          <Image src={'/mascot.svg'} alt="Mascot" width={40} height={40} />
          <h1 className="text-2xl font-extrabold text-green-600 tracking-tight">Lingo</h1>
        </div>
      </Link>
      <nav className="flex flex-1 flex-col gap-y-2 overflow-y-auto">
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
      <div className="p-4">
        <ClerkLoading>
          <Loading />
        </ClerkLoading>
        <ClerkLoaded>
          <UserButton />
        </ClerkLoaded>
      </div>
    </aside>
  );
};
