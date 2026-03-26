import React from 'react';
import { cn } from '@/lib/utils';

// ===== Skeleton Loader =====
export function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn('animate-pulse rounded-lg bg-dark-lighter/50', className)}
      {...props}
    />
  );
}

// ===== Card =====
export function Card({ className, children, glow, ...props }) {
  return (
    <div
      className={cn(
        'glass-card rounded-2xl p-6 transition-all duration-300 hover:border-primary/20',
        glow && 'glow-green',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// ===== Badge =====
export function Badge({ variant = 'default', className, children }) {
  const variants = {
    default: 'bg-primary/20 text-primary',
    success: 'bg-success/20 text-success',
    warning: 'bg-warning/20 text-warning',
    danger: 'bg-danger/20 text-danger',
    info: 'bg-secondary/20 text-secondary',
  };

  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', variants[variant], className)}>
      {children}
    </span>
  );
}

// ===== Button =====
export function Button({ variant = 'primary', size = 'md', className, children, ...props }) {
  const variants = {
    primary: 'bg-primary hover:bg-primary-light text-white shadow-lg shadow-primary/20',
    secondary: 'glass hover:bg-dark-lighter text-text-primary',
    ghost: 'hover:bg-dark-lighter/50 text-text-secondary hover:text-text-primary',
    danger: 'bg-danger hover:bg-danger/80 text-white',
    outline: 'border border-primary/30 text-primary hover:bg-primary/10',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base',
    xl: 'px-10 py-4 text-lg',
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

// ===== Input =====
export function Input({ className, label, icon: Icon, ...props }) {
  return (
    <div className="space-y-2">
      {label && <label className="text-sm font-medium text-text-secondary">{label}</label>}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className="h-5 w-5 text-text-secondary" />
          </div>
        )}
        <input
          className={cn(
            'w-full glass rounded-xl px-4 py-3 text-text-primary placeholder:text-text-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all',
            Icon && 'pl-10',
            className
          )}
          {...props}
        />
      </div>
    </div>
  );
}

// ===== Stat Card =====
export function StatCard({ title, value, change, icon: Icon, color = 'primary', loading }) {
  const colorMap = {
    primary: { bg: 'from-primary/20 to-primary/5', icon: 'text-primary', glow: 'shadow-primary/10' },
    secondary: { bg: 'from-secondary/20 to-secondary/5', icon: 'text-secondary', glow: 'shadow-secondary/10' },
    accent: { bg: 'from-accent/20 to-accent/5', icon: 'text-accent', glow: 'shadow-accent/10' },
    warning: { bg: 'from-warning/20 to-warning/5', icon: 'text-warning', glow: 'shadow-warning/10' },
  };

  if (loading) {
    return (
      <div className="glass-card rounded-2xl p-6">
        <Skeleton className="h-4 w-20 mb-4" />
        <Skeleton className="h-8 w-32 mb-2" />
        <Skeleton className="h-3 w-24" />
      </div>
    );
  }

  const colors = colorMap[color];

  return (
    <div className={cn('glass-card rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl', colors.glow)}>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-text-secondary">{title}</p>
        <div className={cn('p-2.5 rounded-xl bg-gradient-to-br', colors.bg)}>
          <Icon className={cn('h-5 w-5', colors.icon)} />
        </div>
      </div>
      <h3 className="text-3xl font-bold text-text-primary mb-1">{value}</h3>
      {change && (
        <p className={cn('text-sm font-medium', change > 0 ? 'text-success' : 'text-danger')}>
          {change > 0 ? '↑' : '↓'} {Math.abs(change)}% from last month
        </p>
      )}
    </div>
  );
}

// ===== Progress Bar =====
export function ProgressBar({ value, max = 100, color = 'primary', size = 'md', showLabel = true }) {
  const percentage = Math.min((value / max) * 100, 100);
  const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };
  const colors = {
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    accent: 'bg-accent',
    success: 'bg-success',
    warning: 'bg-warning',
    danger: 'bg-danger',
  };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between mb-1">
          <span className="text-xs text-text-secondary">{Math.round(percentage)}% complete</span>
        </div>
      )}
      <div className={cn('w-full bg-dark-lighter rounded-full overflow-hidden', heights[size])}>
        <div
          className={cn('rounded-full transition-all duration-700 ease-out', colors[color], heights[size])}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
