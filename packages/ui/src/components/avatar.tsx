import * as React from 'react';
import { cn } from '../lib/cn';

export const Avatar = ({ className, initials }: { className?: string; initials: string }) => (
  <div
    className={cn(
      'inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--veloura-primary)] text-xs font-semibold text-[var(--veloura-primary-foreground)]',
      className
    )}
    aria-label="Avatar"
  >
    {initials.slice(0, 2).toUpperCase()}
  </div>
);
