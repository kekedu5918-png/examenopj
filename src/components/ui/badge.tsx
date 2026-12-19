import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/utils/cn';

const badgeVariants = cva(
  'inline-flex items-center rounded-sm border px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'border-ij-border bg-ij-surface-2 text-ij-text',
        secondary: 'border-transparent bg-ij-primary text-ij-bg',
        destructive: 'border-transparent bg-ij-danger text-ij-bg',
        outline: 'border-ij-border-strong text-ij-text',
        examen: 'border-ij-border bg-ij-surface text-ij-text',
        examenSuccess: 'border-ij-success/40 bg-ij-success/10 text-ij-success',
        examenPremium: 'border-ij-accent/40 bg-ij-accent-soft text-ij-accent',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
