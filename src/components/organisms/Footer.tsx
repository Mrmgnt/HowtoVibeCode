import React from 'react';
import { MGNIFY_URL } from '../../data/vibeStages';
import { Icon } from '../atoms/Icon';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-border-subtle/80 bg-surface/50 mt-auto">
      <div className="max-w-manual mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="text-lg font-extrabold text-ink tracking-tight">
            Vibe <span className="font-serif italic font-normal text-xl text-accent">Code</span>{' '}
            <span className="text-xs font-medium text-ink-tertiary ml-1">oleh Razki</span>
          </div>
          <p className="text-xs sm:text-sm text-ink-secondary mt-1.5 max-w-md leading-relaxed">
            Panduan praktis delapan tahap membangun perangkat lunak terstruktur bersama agen AI, dilengkapi rujukan penyusunan PRD melalui mgnify by Razki.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 text-xs sm:text-sm font-medium">
          <a
            href="#alur-kerja"
            className="min-h-[44px] px-3.5 inline-flex items-center rounded-full text-ink-secondary hover:text-ink hover:bg-surface-muted/70 transition-colors"
          >
            Peta Alur
          </a>
          <a
            href="#prinsip"
            className="min-h-[44px] px-3.5 inline-flex items-center rounded-full text-ink-secondary hover:text-ink hover:bg-surface-muted/70 transition-colors"
          >
            Prinsip
          </a>
          <a
            href="#tahap-1"
            className="min-h-[44px] px-3.5 inline-flex items-center rounded-full text-ink-secondary hover:text-ink hover:bg-surface-muted/70 transition-colors"
          >
            Tahap 01 - 08
          </a>
          <a
            href={MGNIFY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group min-h-[44px] pl-2.5 pr-4 inline-flex items-center gap-2 rounded-full bg-surface text-ink ring-1 ring-border-subtle shadow-sm hover:ring-accent/50 hover:-translate-y-0.5 transition-all duration-200 font-semibold"
          >
            <span className="w-5 h-5 rounded-full bg-white p-0.5 ring-1 ring-black/10 inline-flex items-center justify-center shrink-0">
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
            <Icon
              name="external"
              className="w-3.5 h-3.5 text-ink-tertiary group-hover:text-accent transition-colors"
            />
          </a>
        </div>
      </div>

      <div className="border-t border-border-subtle/60">
        <div className="max-w-manual mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-ink-tertiary">
          <span>&copy; 2026 Vibe Code oleh Razki.</span>
          <span>Delapan tahap: Perencanaan hingga Pengujian</span>
        </div>
      </div>
    </footer>
  );
};
