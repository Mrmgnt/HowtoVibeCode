import React, { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setMobileNav, toggleMobileNav, toggleTheme } from '../../store/slices/uiSlice';
import { Icon } from '../atoms/Icon';
import { NavLinks } from '../molecules/NavLinks';

export const TopNavBar: React.FC = () => {
  const dispatch = useAppDispatch();
  const isMobileNavOpen = useAppSelector((state) => state.ui.isMobileNavOpen);
  const theme = useAppSelector((state) => state.ui.theme);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('htvc-theme', theme);
    } catch {
      // Storage may be restricted in private browsing contexts.
    }
  }, [theme]);

  useEffect(() => {
    if (!isMobileNavOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        dispatch(setMobileNav(false));
        menuTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileNavOpen, dispatch]);

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    dispatch(setMobileNav(false));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.replaceState(null, '', '#alur-kerja');
  };

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-subtle/70 bg-canvas/85 backdrop-blur-md">
      <nav
        aria-label="Navigasi utama"
        className="max-w-manual mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        <a
          href="#alur-kerja"
          onClick={scrollToTop}
          className="group min-h-[44px] inline-flex items-baseline gap-2 py-2 rounded-lg"
        >
          <span className="text-lg sm:text-xl font-extrabold tracking-tight text-ink">
            Vibe <span className="font-serif italic font-normal text-[1.35rem] text-accent">Code</span>
          </span>
          <span className="text-xs text-ink-tertiary font-medium">oleh Razki</span>
        </a>

        <div className="hidden md:flex items-center">
          <NavLinks orientation="horizontal" />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? 'Mode gelap aktif, beralih ke mode terang' : 'Mode terang aktif, beralih ke mode gelap'}
            onClick={() => dispatch(toggleTheme())}
            className="group min-h-[44px] inline-flex items-center px-1.5 rounded-full"
          >
            <span className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-muted/90 ring-1 ring-border-subtle transition-colors group-hover:ring-border-strong/50">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                  !isDark
                    ? 'bg-surface text-ink shadow-sm font-semibold'
                    : 'text-ink-tertiary'
                }`}
              >
                <Icon name="sun" className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Terang</span>
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                  isDark
                    ? 'bg-surface text-ink shadow-sm font-semibold'
                    : 'text-ink-tertiary'
                }`}
              >
                <Icon name="moon" className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Gelap</span>
              </span>
            </span>
          </button>

          <button
            ref={menuTriggerRef}
            type="button"
            onClick={() => dispatch(toggleMobileNav())}
            aria-expanded={isMobileNavOpen}
            aria-controls="mobile-nav-panel"
            className="md:hidden min-h-[44px] px-3.5 py-2 rounded-full bg-surface-muted/90 ring-1 ring-border-subtle text-ink hover:bg-surface inline-flex items-center gap-2 text-xs font-semibold transition-all"
          >
            <Icon name={isMobileNavOpen ? 'close' : 'menu'} className="w-4 h-4" />
            <span>{isMobileNavOpen ? 'Tutup' : 'Menu'}</span>
          </button>
        </div>
      </nav>

      {isMobileNavOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden border-t border-border-subtle/80 bg-canvas/95 backdrop-blur-md px-4 py-3"
        >
          <NavLinks orientation="vertical" />
        </div>
      )}
    </header>
  );
};
