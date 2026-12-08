import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md';
  className?: string;
}

const variantClasses = {
  default: 'bg-neutral-100 text-neutral-800 border border-neutral-200',
  success: 'bg-gradient-to-r from-success-100 to-success-50 text-success-800 border border-success-200',
  warning: 'bg-gradient-to-r from-warning-100 to-warning-50 text-warning-800 border border-warning-200',
  danger: 'bg-gradient-to-r from-danger-100 to-danger-50 text-danger-800 border border-danger-200',
  info: 'bg-gradient-to-r from-primary-100 to-primary-50 text-primary-800 border border-primary-200'
};

const sizeClasses = {
  sm: 'px-2.5 py-1 text-xs',
  md: 'px-3 py-1.5 text-sm'
};

export function Badge({ children, variant = 'default', size = 'md', className }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center font-medium rounded-full transition-all duration-200',
      variantClasses[variant],
      sizeClasses[size],
      className
    )}>
      {children}
    </span>
  );
}
