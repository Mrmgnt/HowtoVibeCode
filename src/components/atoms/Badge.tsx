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
      ? 'bg-accent-soft text-accent-soft-ink ring-1 ring-accent/25'
      : tone === 'dashed'
        ? 'bg-surface-muted/70 text-ink-secondary border border-dashed border-border-strong/70'
        : 'bg-surface-muted/80 text-ink-secondary ring-1 ring-border-subtle';

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${toneClasses} ${className}`}
    >
      {children}
    </span>
  );
};
