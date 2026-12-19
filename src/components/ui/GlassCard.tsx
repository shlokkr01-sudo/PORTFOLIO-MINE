import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Reusable dark translucent card matching the portfolio design system.
 */
export function GlassCard({ children, className = '' }: GlassCardProps) {
  return <div className={`glass-card ${className}`}>{children}</div>;
}
