'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useSyncExternalStore } from 'react';

import { ROUTES } from '@/lib/routes';
import { useExitModal } from '@/store/use-exit-modal';

import { Button } from '../ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';

const emptySubscribe = () => () => {};

export const ExitModal = () => {
  const router = useRouter();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true, // Giá trị trả về khi ở môi trường Client
    () => false // Giá trị trả về khi ở môi trường Server
  );
  const { isOpen, onClose } = useExitModal();

  if (!isClient) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-4 justify-center mb-5">
            <Image src="/mascot_sad.svg" alt="Mascot" width={80} height={80} />
          </div>
          <DialogTitle className="text-center text-2xl font-bold">Wait, don&apos;t go!</DialogTitle>
          <DialogDescription className="text-center text-base">
            You&apos;re about to leave the lesson. Are you sure?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mb-4">
          <div className="flex flex-col gap-y-4 w-full ">
            <Button variant={'primary'} className="w-full" size={'lg'} onClick={onClose}>
              Keep learning
            </Button>
            <Button
              variant={'dangerOutline'}
              className="w-full"
              size={'lg'}
              onClick={() => {
                onClose();
                router.push(ROUTES.LEARN);
              }}
            >
              End Lesson
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
