import { MobileHeader } from '@/components/element/mobile-header';
import { Sidebar } from '@/components/sidebar/Sidebar';

type Props = {
  children: React.ReactNode;
};

export default function MainLayout({ children }: Props) {
  return (
    <div className="min-h-dvh">
      <MobileHeader />
      <Sidebar className="hidden lg:flex" />
      <main className="min-h-dvh pb-24 pt-16 lg:pb-0 lg:pl-72 lg:pt-0">
        <div className="mx-auto min-h-full w-full max-w-360">{children}</div>
      </main>
    </div>
  );
}
