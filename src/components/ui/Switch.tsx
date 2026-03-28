import React from 'react';
import { cn } from '@/lib/utils';

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  description?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, label, description, size = 'md', id, ...props }, ref) => {
    const switchId = id || `switch-${Math.random().toString(36).substr(2, 9)}`;
    
    const sizeClasses = {
      sm: {
        track: 'w-8 h-4',
        thumb: 'w-3 h-3 data-[state=checked]:translate-x-4'
      },
      md: {
        track: 'w-11 h-6',
        thumb: 'w-5 h-5 data-[state=checked]:translate-x-5'
      },
      lg: {
        track: 'w-14 h-7',
        thumb: 'w-6 h-6 data-[state=checked]:translate-x-7'
      }
    };

    return (
      <div className={cn('flex items-start gap-3', className)}>
        <div className="relative">
          <input
            type="checkbox"
            id={switchId}
            ref={ref}
            className="sr-only peer"
            {...props}
          />
          <label
            htmlFor={switchId}
            className={cn(
              'relative inline-flex cursor-pointer items-center rounded-full border-2 border-transparent transition-colors',
              'bg-muted peer-checked:bg-primary',
              'peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background',
              'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
              sizeClasses[size].track
            )}
          >
            <span
              className={cn(
                'pointer-events-none block rounded-full bg-background shadow-lg ring-0 transition-transform',
                'peer-checked:translate-x-5',
                sizeClasses[size].thumb
              )}
            />
          </label>
        </div>
        
        {(label || description) && (
          <div className="flex-1 space-y-1">
            {label && (
              <label
                htmlFor={switchId}
                className="text-sm font-medium leading-none cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {label}
              </label>
            )}
            {description && (
              <p className="text-sm text-muted-foreground">
                {description}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Switch.displayName = 'Switch';

export { Switch };