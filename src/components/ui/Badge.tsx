import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'error';
  children: React.ReactNode;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    const variants = {
      default: 'badge-default',
      secondary: 'badge-secondary',
      outline: 'badge-outline',
      success: 'bg-success text-success-foreground hover:bg-success/80 border-transparent',
      warning: 'bg-warning text-warning-foreground hover:bg-warning/80 border-transparent',
      error: 'bg-error text-error-foreground hover:bg-error/80 border-transparent'
    };

    return (
      <div
        ref={ref}
        className={cn('badge', variants[variant], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };