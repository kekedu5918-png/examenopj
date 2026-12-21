import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/utils/cn';
import { Slot } from '@radix-ui/react-slot';

import { SexyBoarder } from '../sexy-boarder';

const buttonVariants = cva(
  'w-fit inline-flex items-center justify-center whitespace-nowrap text-sm rounded-lg font-ij-sans font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ij-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ij-bg disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-ij-accent font-semibold text-white hover:opacity-90',
        destructive: 'bg-ij-danger font-semibold text-white hover:bg-ij-danger/90',
        outline: 'border border-ij-border bg-ij-surface font-semibold text-ij-text hover:border-ij-border-strong',
        secondary: 'border border-ij-border bg-ij-surface font-semibold text-ij-text hover:bg-ij-surface-2',
        ghost: 'text-ij-text hover:bg-ij-surface-2',
        link: 'font-semibold text-ij-accent underline-offset-4 hover:underline',
        orange: 'bg-ij-accent font-semibold text-white hover:opacity-90',
        sexy: 'bg-ij-primary font-semibold text-white transition-all hover:opacity-90',
        examen:
          'rounded-lg bg-ij-accent font-semibold text-white hover:opacity-90',
        examenOutline:
          'rounded-lg border border-ij-border bg-ij-surface font-semibold text-ij-text hover:border-ij-border-strong',
        examenSecondary:
          'rounded-lg border border-ij-border bg-ij-surface font-semibold text-ij-text hover:border-ij-border-strong',
      },
      size: {
        default: 'min-h-11 px-4',
        sm: 'min-h-11 rounded-lg px-3 text-[13px]',
        lg: 'min-h-11 rounded-lg px-6',
        icon: 'h-11 w-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <WithSexyBorder variant={variant} className={cn('w-fit', className)}>
        <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
      </WithSexyBorder>
    );
  }
);
Button.displayName = 'Button';

export function WithSexyBorder({
  variant,
  className,
  children,
}: {
  variant: string | null | undefined;
  className?: string;
  children: React.ReactNode;
}) {
  if (variant === 'sexy') {
    return <SexyBoarder className={className}>{children}</SexyBoarder>;
  } else {
    return <>{children}</>;
  }
}

export { Button, buttonVariants };
