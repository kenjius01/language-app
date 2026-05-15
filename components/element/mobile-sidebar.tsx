import { Menu } from 'lucide-react';

import { Sidebar } from '../sidebar/Sidebar';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '../ui/sheet';

export const MobileSidebar = () => {
  return (
    <Sheet>
      <SheetTrigger>
        <Menu className="text-white" />
      </SheetTrigger>
      <SheetContent className="p-0 z-50" side="left">
        <SheetTitle className="sr-only">menu</SheetTitle>
        <Sidebar />
      </SheetContent>
    </Sheet>
  );
};
