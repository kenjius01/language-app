'use client';
import { ClerkLoaded, ClerkLoading, SignInButton, SignUpButton, useUser } from '@clerk/nextjs';
import Image from 'next/image';
import Link from 'next/link';

import { Loading } from '@/components/skeleton/Loading';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/routes';

export default function Home() {
  const { isSignedIn } = useUser();

  return (
    <div className="max-w-247 mx-auto flex flex-col flex-1 w-full lg:flex-row items-center justify-center p-4 gap-2">
      <div className="relative w-60 h-60 lg:w-106 lg:h-106 mb-8 lg:mb-0">
        <Image loading="eager" src={'/hero.svg'} alt="Hero Image" fill />
      </div>
      <div className="flex flex-col items-center gap-y-8">
        <h1 className="text-xl lg:text-3xl font-bold text-neutral-600 max-w-120 text-center">
          Learn, practice, and master new languages with Lingo
        </h1>
        <div className="flex flex-col items-center gap-y-3 max-w-82.5 w-full">
          <ClerkLoading>
            <Loading />
          </ClerkLoading>
          <ClerkLoaded>
            {isSignedIn ? (
              <Button size={'lg'} variant={'secondary'} className="w-full" asChild>
                <Link href={ROUTES.LEARN}>Continue learning</Link>
              </Button>
            ) : (
              <div className="flex flex-col gap-4">
                <SignUpButton mode="modal" forceRedirectUrl={ROUTES.LEARN}>
                  <Button size={'lg'} variant={'secondary'} className="w-full">
                    Get started
                  </Button>
                </SignUpButton>

                <SignInButton mode="modal" forceRedirectUrl={ROUTES.LEARN}>
                  <Button size={'lg'} variant={'primaryOutline'} className="w-full">
                    I already have an account
                  </Button>
                </SignInButton>
              </div>
            )}
          </ClerkLoaded>
        </div>
      </div>
    </div>
  );
}
