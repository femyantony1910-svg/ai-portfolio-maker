/**
 * Card component - main container for content
 */

import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'gradient';
  hover?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', hover = false, ...props }, ref) => {
    const variantStyles = {
      default: 'bg-muted border border-muted/50',
      glass: 'glass',
      gradient:
        'bg-gradient-to-br from-primary/10 via-transparent to-accent/10 border border-primary/20',
    };

    return (
      <div
        ref={ref}
        className={`rounded-xl p-6 transition-all duration-300 ${variantStyles[variant]} ${
          hover ? 'hover:shadow-lg hover:shadow-primary/10 hover:scale-105' : ''
        } ${className}`}
        {...props}
      />
    );
  }
);

Card.displayName = 'Card';
