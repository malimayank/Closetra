import { cn } from '../lib/cn';

export const Skeleton = ({ className }: { className?: string }) => (
  <div
    className={cn('animate-pulse rounded-[var(--veloura-radius-md)] bg-zinc-200/60 dark:bg-zinc-700/60', className)}
    aria-hidden="true"
  />
);
