'use client';

import { Menu } from 'lucide-react';

import { Sidebar } from '../sidebar/Sidebar';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '../ui/sheet';

export const MobileSidebar = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open navigation">
          <Menu aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent className="z-50 w-[min(88vw,19rem)] p-0" side="left">
        <SheetTitle className="sr-only">Main navigation</SheetTitle>
        <SheetDescription className="sr-only">
          Navigate between Lingo learning pages.
        </SheetDescription>
        <Sidebar />
      </SheetContent>
    </Sheet>
  );
};
