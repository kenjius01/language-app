'use client';

import { ClerkLoaded, ClerkLoading, SignInButton, UserButton, useUser } from '@clerk/nextjs';
import Image from 'next/image';

import { Loading } from '@/components/skeleton/Loading';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/routes';

export const Header = () => {
  const { isSignedIn } = useUser();

  return (
    <header className="w-full h-20 border-b-2 border-slate-200 px-4">
      <div className="lg:max-w-5xl mx-auto flex items-center justify-between h-full">
        <div className="pt-8 pl-4 pb-7 flex items-center gap-x-3">
          <Image src={'/mascot.svg'} alt="Mascot" width={40} height={40} />
          <h1 className="text-2xl font-extrabold text-green-600 tracking-tight">Lingo</h1>
        </div>
        <ClerkLoading>
          <Loading />
        </ClerkLoading>
        <ClerkLoaded>
          {isSignedIn ? (
            <UserButton />
          ) : (
            <SignInButton mode="modal" forceRedirectUrl={ROUTES.LEARN}>
              <Button variant={'primary'}>LogIn</Button>
            </SignInButton>
          )}
        </ClerkLoaded>
      </div>
    </header>
  );
};
