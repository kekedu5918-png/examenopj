import * as React from 'react';

import { cn } from '@/utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        'flex h-9 w-full rounded-md border border-ij-border bg-ij-surface px-3 py-1 text-sm text-ij-text transition-colors placeholder:text-ij-text-subtle focus-visible:border-ij-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/30 disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = 'Input';

export { Input };
