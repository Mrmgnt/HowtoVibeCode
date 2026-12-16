import React from 'react';
import { CORE_PRINCIPLES } from '../../data/vibeStages';

export const ConceptSection: React.FC = () => {
  return (
    <section id="prinsip" className="w-full py-12 sm:py-16 scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4">
          <p className="text-xs font-semibold text-accent">
            Fondasi Metodologi
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1.5 leading-snug">
            Empat Prinsip Agar Hasil Kode{' '}
            <span className="font-serif italic font-normal text-accent text-[1.12em]">
              Tetap Terukur
            </span>
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-ink-secondary leading-relaxed">
            Vibe coding bukan berarti menyerahkan seluruh keputusan secara acak kepada AI. Kualitas aplikasi ditentukan oleh kejelasan dokumen acuan, pembatasan ruang lingkup obrolan, dan disiplin penyaringan antarmuka.
          </p>

          <div className="mt-6 pt-5 border-t border-border-subtle/80 space-y-2.5 text-xs text-ink-secondary">
            <div className="font-semibold text-ink">Pintasan kerja yang disarankan:</div>
            <div className="flex items-center justify-between gap-2">
              <span>Mode Perencanaan</span>
              <span>
                <kbd className="font-mono px-2 py-0.5 rounded-md bg-surface ring-1 ring-border-subtle text-ink shadow-sm">
                  Shift + Tab
                </kbd>{' '}
                / <code className="font-mono text-ink">/plan</code>
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>Injeksi Spesifikasi</span>
              <code className="font-mono text-ink">@docs/PRD.md</code>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>Pedoman Visual</span>
              <code className="font-mono text-ink">@uiux/DESIGN.md</code>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
          {CORE_PRINCIPLES.map((item, idx) => (
            <article
              key={item.index}
              className="pt-5 border-t border-border-subtle flex flex-col justify-between gap-3"
            >
              <div>
                <span className="font-serif italic text-3xl text-accent leading-none">
                  0{idx + 1}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-ink mt-2 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {item.summary}
                </p>
              </div>
              <p className="text-xs text-ink-tertiary leading-relaxed">
                <strong className="font-semibold text-ink">Praktik:</strong> {item.practice}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
