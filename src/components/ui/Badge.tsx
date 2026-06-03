import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'gray';
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'primary',
  className,
  children,
  ...props
}) => {
  const variantClasses = {
    primary: 'bg-primary-light text-primary border border-primary/20 font-semibold',
    success: 'bg-success-light text-success border border-success/20 font-semibold',
    warning: 'bg-warning-light text-warning border border-warning/20 font-semibold',
    error: 'bg-error-light text-error border border-error/20 font-semibold',
    gray: 'bg-gray-100 text-gray-700 border border-gray-200 font-semibold',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center px-3 py-1.5 rounded-full text-sm transition-all duration-200 hover:shadow-sm',
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number; // 0-100
  variant?: 'primary' | 'success' | 'warning';
}

export const Progress: React.FC<ProgressProps> = ({
  value,
  variant = 'primary',
  className,
  ...props
}) => {
  const variantClasses = {
    primary: 'bg-primary',
    success: 'bg-success',
    warning: 'bg-warning',
  };

  return (
    <div
      className={cn('w-full h-2 bg-gray-200 rounded-full overflow-hidden', className)}
      {...props}
    >
      <div
        className={cn('h-full transition-all duration-300', variantClasses[variant])}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
};

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
}

export const Spinner: React.FC<SpinnerProps> = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  return (
    <svg
      className={cn('animate-spin text-primary', sizeClasses[size])}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
};
