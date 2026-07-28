'use client';

import { Menu } from 'lucide-react';
import dynamic from 'next/dynamic';

import { Button } from '../ui/button';

const MobileSidebar = dynamic(
  () => import('./mobile-sidebar').then((module) => module.MobileSidebar),
  {
    ssr: false,
    loading: () => (
      <Button variant="ghost" size="icon" aria-label="Open navigation" disabled>
        <Menu aria-hidden="true" />
      </Button>
    ),
  }
);

export function MobileSidebarLazy() {
  return <MobileSidebar />;
}
