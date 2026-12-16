import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent';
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
    'inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-md text-sm font-semibold transition-colors duration-150 active:translate-y-[1px] disabled:opacity-50 disabled:active:translate-y-0';

  let variantClasses = '';
  if (variant === 'primary') {
    variantClasses = 'bg-ink text-canvas hover:opacity-90 border border-ink';
  } else if (variant === 'accent') {
    variantClasses = 'bg-accent text-on-accent hover:bg-accent-hover border border-accent';
  } else {
    variantClasses =
      'bg-surface text-ink border border-border-strong hover:bg-surface-muted';
  }

  return (
    <button type={type} className={`${baseClasses} ${variantClasses} ${className}`} {...props}>
      {children}
    </button>
  );
};
