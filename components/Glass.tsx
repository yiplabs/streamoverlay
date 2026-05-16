import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface GlassProps extends HTMLAttributes<HTMLDivElement> {
  flat?: boolean;
}

export const Glass = forwardRef<HTMLDivElement, GlassProps>(
  ({ className, flat, children, ...props }, ref) => (
    <div ref={ref} className={cn('glass', flat && 'glass-flat', className)} {...props}>
      {children}
    </div>
  ),
);
Glass.displayName = 'Glass';
