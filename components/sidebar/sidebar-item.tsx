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
      className="justify-start h-13"
      asChild
    >
      <Link href={href}>
        {iconSrc && (
          <Image src={iconSrc} alt={`${label} icon`} width={32} height={32} className="mr-5" />
        )}
        {label}
      </Link>
    </Button>
  );
};
