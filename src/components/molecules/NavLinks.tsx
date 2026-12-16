import React, { useEffect, useState } from 'react';
import { useAppDispatch } from '../../store/hooks';
import { setMobileNav } from '../../store/slices/uiSlice';

interface NavLinksProps {
  orientation?: 'horizontal' | 'vertical';
}

const NAV_ITEMS = [
  { id: 'alur-kerja', label: 'Alur Kerja' },
  { id: 'mgnify', label: 'mgnify PRD' },
  { id: 'prinsip', label: 'Prinsip Dasar' },
  { id: 'panduan-tahap', label: 'Panduan 8 Tahap' },
];

export const NavLinks: React.FC<NavLinksProps> = ({ orientation = 'horizontal' }) => {
  const dispatch = useAppDispatch();
  const [activeSection, setActiveSection] = useState<string>('alur-kerja');

  useEffect(() => {
    const updateActive = () => {
      const probeY = window.scrollY + 140;
      let matched = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && probeY >= el.offsetTop) {
          matched = item.id;
        }
      }
      setActiveSection(matched);
    };

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    dispatch(setMobileNav(false));
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: 'smooth' });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  const containerClasses =
    orientation === 'vertical'
      ? 'flex flex-col items-stretch gap-1 w-full'
      : 'flex items-center gap-2 lg:gap-4';

  return (
    <div className={containerClasses}>
      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => handleNavigate(e, item.id)}
            aria-current={isActive ? 'location' : undefined}
            className={`min-h-[44px] px-3 inline-flex items-center text-sm font-medium rounded-md transition-colors ${
              isActive
                ? 'text-accent font-semibold bg-accent-soft/70'
                : 'text-ink-secondary hover:text-ink hover:bg-surface-muted'
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </div>
  );
};
