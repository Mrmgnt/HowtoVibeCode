import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  tone?: 'neutral' | 'accent' | 'dashed';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  tone = 'neutral',
  className = '',
}) => {
  const toneClasses =
    tone === 'accent'
      ? 'bg-accent-soft text-accent-soft-ink border border-accent/40'
      : tone === 'dashed'
        ? 'bg-surface-muted text-ink-secondary border border-dashed border-border-strong'
        : 'bg-surface-muted text-ink-secondary border border-border-subtle';

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-mono font-medium ${toneClasses} ${className}`}
    >
      {children}
    </span>
  );
};
