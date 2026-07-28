'use client';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '../ui/button';

type Props = {
  label: string;
  iconSrc: string;
  href: string;
  isActive: boolean;
};

export const SidebarItem = ({ label, iconSrc, href, isActive }: Props) => {
  return (
    <Button
      variant={isActive ? 'sidebarOutline' : 'sidebar'}
      className="h-12 w-full justify-start px-3 normal-case tracking-normal"
      asChild
    >
      <Link href={href}>
        {iconSrc && (
          <Image src={iconSrc} alt="" aria-hidden="true" width={30} height={30} className="mr-3" />
        )}
        {label}
      </Link>
    </Button>
  );
};
