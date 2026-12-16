import React from 'react';

export type IconName =
  | 'arrow-down'
  | 'arrow-right'
  | 'external'
  | 'copy'
  | 'check'
  | 'sun'
  | 'moon'
  | 'menu'
  | 'close'
  | 'doc';

interface IconProps {
  name: IconName;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, className = 'w-4 h-4' }) => {
  switch (name) {
    case 'arrow-down':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className={className}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 4v12m0 0-4.5-4.5M10 16l4.5-4.5" />
        </svg>
      );
    case 'arrow-right':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className={className}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5" />
        </svg>
      );
    case 'external':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className={className}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 4h5v5m0-5L8.5 11.5M15 11.5V15a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h3.5" />
        </svg>
      );
    case 'copy':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className={className}
        >
          <rect x="7" y="7" width="9" height="9" rx="1.5" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 13H4a1 1 0 0 1-1-1V4.5A1.5 1.5 0 0 1 4.5 3H12a1 1 0 0 1 1 1v.5" />
        </svg>
      );
    case 'check':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={className}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 10.5 3.5 3.5 7.5-8" />
        </svg>
      );
    case 'sun':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className={className}
        >
          <circle cx="10" cy="10" r="3.5" />
          <path strokeLinecap="round" d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4" />
        </svg>
      );
    case 'moon':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className={className}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 12.8A6.5 6.5 0 0 1 7.2 4.5a6.5 6.5 0 1 0 8.3 8.3Z" />
        </svg>
      );
    case 'menu':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className={className}
        >
          <path strokeLinecap="round" d="M3.5 6h13M3.5 10h13M3.5 14h13" />
        </svg>
      );
    case 'close':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className={className}
        >
          <path strokeLinecap="round" d="m5 5 10 10M15 5 5 15" />
        </svg>
      );
    case 'doc':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className={className}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 3h5.5L15 6.5V16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 3v4h4M7.5 10.5h5M7.5 13.5h3.5" />
        </svg>
      );
  }
};
