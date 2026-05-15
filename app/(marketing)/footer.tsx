import Image from 'next/image';

import { Button } from '@/components/ui/button';

export const Footer = () => {
  return (
    <footer className="hidden lg:block h-20 w-full border-t-2 border-slate-200 p-2">
      <div className="max-w-5xl mx-auto flex items-center justify-evenly h-full">
        <Button size={'lg'} variant={'ghost'}>
          <Image
            src={'/hr.svg'}
            alt="Croatia"
            loading="eager"
            width={40}
            height={32}
            className="mr-4 rounded-md w-auto h-auto"
          />
          Croatian
        </Button>
        <Button size={'lg'} variant={'ghost'}>
          <Image
            src={'/es.svg'}
            alt="Spain"
            width={40}
            height={32}
            loading="eager"
            className="mr-4 rounded-md w-auto h-auto"
          />
          Spanish
        </Button>
        <Button size={'lg'} variant={'ghost'}>
          <Image
            src={'/fr.svg'}
            alt="France"
            width={40}
            height={32}
            loading="eager"
            className="mr-4 rounded-md w-auto h-auto"
          />
          French
        </Button>
        <Button size={'lg'} variant={'ghost'}>
          <Image
            src={'/jp.svg'}
            alt="Japan"
            width={40}
            height={32}
            className="mr-4 rounded-md w-auto h-auto"
          />
          Japanese
        </Button>
        <Button size={'lg'} variant={'ghost'}>
          <Image
            src={'/it.svg'}
            alt="Italy"
            width={40}
            height={32}
            className="mr-4 rounded-md w-auto h-auto"
          />
          Italian
        </Button>
      </div>
    </footer>
  );
};
