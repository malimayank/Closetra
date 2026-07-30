import * as React from 'react';
import { cn } from '../lib/cn';

export const Card = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'rounded-[var(--veloura-radius-lg)] border border-[var(--veloura-border)] bg-[var(--veloura-surface)] p-6 shadow-[var(--veloura-shadow-sm)]',
      className
    )}
    {...props}
  />
);
