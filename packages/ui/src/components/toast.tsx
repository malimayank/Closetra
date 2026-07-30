import * as React from 'react';
import { cn } from '../lib/cn';

export type ToastTone = 'success' | 'error' | 'info';

export const Toast = ({
  tone,
  title,
  description
}: {
  tone: ToastTone;
  title: string;
  description: string;
}) => {
  const toneClasses = {
    success: 'border-emerald-500/40 bg-emerald-500/10',
    error: 'border-red-500/40 bg-red-500/10',
    info: 'border-blue-500/40 bg-blue-500/10'
  };

  return (
    <div className={cn('rounded-[var(--veloura-radius-md)] border px-4 py-3', toneClasses[tone])} role="status">
      <p className="font-medium">{title}</p>
      <p className="text-sm opacity-90">{description}</p>
    </div>
  );
};
