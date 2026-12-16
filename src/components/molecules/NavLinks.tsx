import React, { useEffect, useState } from 'react';
import { useAppDispatch } from '../../store/hooks';
import { setMobileNav } from '../../store/slices/uiSlice';

interface NavLinksProps {
  orientation?: 'horizontal' | 'vertical';
}

const NAV_ITEMS = [
  { id: 'alur-kerja', label: 'Alur Kerja' },
  { id: 'mgnify', label: 'mgnify PRD' },
  { id: 'prinsip', label: 'Prinsip' },
  { id: 'panduan-tahap', label: '8 Tahap' },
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

  if (orientation === 'vertical') {
    return (
      <div className="flex flex-col items-stretch gap-1 w-full">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavigate(e, item.id)}
              aria-current={isActive ? 'location' : undefined}
              className={`min-h-[44px] px-3.5 inline-flex items-center justify-between text-sm rounded-xl transition-colors ${
                isActive
                  ? 'text-ink font-semibold bg-surface-muted'
                  : 'text-ink-secondary hover:text-ink hover:bg-surface-muted/60'
              }`}
            >
              <span>{item.label}</span>
              {isActive && <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-accent" />}
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-muted/60 ring-1 ring-border-subtle/70">
      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => handleNavigate(e, item.id)}
            aria-current={isActive ? 'location' : undefined}
            className={`min-h-[44px] py-2 px-4 inline-flex items-center text-xs lg:text-sm rounded-full transition-all duration-200 ${
              isActive
                ? 'bg-surface text-ink font-semibold shadow-sm'
                : 'text-ink-secondary hover:text-ink font-medium'
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </div>
  );
};
