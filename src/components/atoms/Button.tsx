import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  type = 'button',
  children,
  className = '',
  ...props
}) => {
  const baseClasses =
    'group inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ease-out active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none';

  let variantClasses = '';
  if (variant === 'primary') {
    variantClasses =
      'bg-ink text-canvas shadow-[0_2px_8px_-2px_rgba(20,20,19,0.28),inset_0_1px_0_rgba(255,255,255,0.14)] hover:-translate-y-0.5 hover:shadow-[0_6px_16px_-4px_rgba(20,20,19,0.32)]';
  } else if (variant === 'accent') {
    variantClasses =
      'bg-accent text-on-accent shadow-[0_2px_10px_-2px_rgba(173,46,25,0.35),inset_0_1px_0_rgba(255,255,255,0.18)] hover:bg-accent-hover hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-4px_rgba(173,46,25,0.4)]';
  } else if (variant === 'ghost') {
    variantClasses =
      'bg-transparent text-ink-secondary hover:text-ink hover:bg-surface-muted/80';
  } else {
    variantClasses =
      'bg-surface text-ink ring-1 ring-border-strong/45 shadow-[0_1px_3px_rgba(20,20,19,0.05)] hover:bg-surface-muted/70 hover:ring-border-strong/80 hover:-translate-y-0.5';
  }

  return (
    <button type={type} className={`${baseClasses} ${variantClasses} ${className}`} {...props}>
      {children}
    </button>
  );
};
