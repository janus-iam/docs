'use client';

import type { ComponentProps } from 'react';
import { Header } from 'fumadocs-ui/layouts/home/slots/header';
import { cn } from '@/lib/cn';

/** Floating pill nav for the home layout. */
export function HomeHeader({ className, ...props }: ComponentProps<'header'>) {
  return (
    <Header
      className={cn(
        'top-3 z-40 mx-auto h-auto w-[calc(100%-1.5rem)] max-w-(--fd-layout-width) sm:top-4 sm:w-[calc(100%-2rem)]',
        className,
      )}
      {...props}
    />
  );
}
