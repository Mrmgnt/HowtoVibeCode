import React from 'react';
import { MGNIFY_URL } from '../../data/vibeStages';
import { Icon } from '../atoms/Icon';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-border-subtle bg-surface mt-auto">
      <div className="max-w-manual mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="text-base font-extrabold text-ink tracking-tight">
            Vibe Code <span className="font-mono text-xs font-normal text-ink-tertiary">oleh Razki</span>
          </div>
          <p className="text-xs sm:text-sm text-ink-secondary mt-1.5 max-w-md">
            Panduan praktis delapan tahap membangun perangkat lunak terstruktur bersama agen AI, dilengkapi rujukan penyusunan PRD melalui mgnify by Razki.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm font-medium">
          <a
            href="#alur-kerja"
            className="min-h-[44px] px-3 inline-flex items-center rounded-md text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors"
          >
            Peta Alur
          </a>
          <a
            href="#prinsip"
            className="min-h-[44px] px-3 inline-flex items-center rounded-md text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors"
          >
            Prinsip Dasar
          </a>
          <a
            href="#tahap-1"
            className="min-h-[44px] px-3 inline-flex items-center rounded-md text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors"
          >
            Tahap 01 - 08
          </a>
          <a
            href={MGNIFY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-3.5 inline-flex items-center gap-2 rounded-md bg-accent-soft text-accent-soft-ink font-semibold hover:opacity-90 transition-opacity"
          >
            <span className="w-4 h-4 rounded bg-white p-0.5 ring-1 ring-black/10 inline-flex items-center justify-center shrink-0">
              <img
                src="/logos/mgnify.svg"
                alt=""
                width={14}
                height={14}
                loading="lazy"
                className="w-full h-full object-contain"
              />
            </span>
            <span>mgnify by Razki</span>
            <Icon name="external" className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="border-t border-border-subtle">
        <div className="max-w-manual mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-ink-tertiary">
          <span>&copy; 2026 Vibe Code oleh Razki.</span>
          <span className="font-mono">8 Tahap: Perencanaan hingga Pengujian</span>
        </div>
      </div>
    </footer>
  );
};
