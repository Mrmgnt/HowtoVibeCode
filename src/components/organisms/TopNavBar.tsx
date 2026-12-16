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

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-subtle bg-canvas/95 backdrop-blur-md">
      <nav
        aria-label="Navigasi utama"
        className="max-w-manual mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        <a
          href="#alur-kerja"
          onClick={scrollToTop}
          className="min-h-[44px] inline-flex items-baseline gap-2 py-2 rounded-md"
        >
          <span className="text-base sm:text-lg font-extrabold tracking-tight text-ink">
            Vibe Code
          </span>
          <span className="font-mono text-xs text-ink-tertiary">oleh Razki</span>
        </a>

        <div className="hidden md:flex items-center gap-2">
          <NavLinks orientation="horizontal" />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => dispatch(toggleTheme())}
            aria-label={theme === 'dark' ? 'Aktifkan tema terang' : 'Aktifkan tema gelap'}
            className="min-h-[44px] px-3 py-2 rounded-md border border-border-strong bg-surface text-ink hover:bg-surface-muted inline-flex items-center gap-2 text-xs font-semibold transition-colors"
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} className="w-4 h-4" />
            <span className="hidden sm:inline">
              {theme === 'dark' ? 'Tema Terang' : 'Tema Gelap'}
            </span>
          </button>

          <button
            ref={menuTriggerRef}
            type="button"
            onClick={() => dispatch(toggleMobileNav())}
            aria-expanded={isMobileNavOpen}
            aria-controls="mobile-nav-panel"
            className="md:hidden min-h-[44px] px-3 py-2 rounded-md border border-border-strong bg-surface text-ink hover:bg-surface-muted inline-flex items-center gap-2 text-xs font-semibold"
          >
            <Icon name={isMobileNavOpen ? 'close' : 'menu'} className="w-4 h-4" />
            <span>{isMobileNavOpen ? 'Tutup' : 'Menu'}</span>
          </button>
        </div>
      </nav>

      {isMobileNavOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden border-t border-border-subtle bg-surface px-4 py-4 shadow-sm"
        >
          <NavLinks orientation="vertical" />
        </div>
      )}
    </header>
  );
};
