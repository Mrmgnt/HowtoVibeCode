import React from 'react';
import { CORE_PRINCIPLES } from '../../data/vibeStages';

export const ConceptSection: React.FC = () => {
  return (
    <section id="prinsip" className="w-full py-10 sm:py-14 scroll-mt-24">
      <div className="max-w-3xl mb-8">
        <p className="font-mono text-xs font-semibold text-accent">
          Fondasi metodologi
        </p>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1">
          Empat Prinsip Kerja Agar Hasil Kode Terukur
        </h2>
        <p className="mt-3 text-sm sm:text-base text-ink-secondary leading-relaxed">
          Vibe coding bukan berarti menyerahkan seluruh keputusan secara acak kepada AI. Kualitas aplikasi ditentukan oleh seberapa rapi Anda menyiapkan dokumen acuan, membatasi ruang lingkup percakapan, dan menyaring mutu antarmuka.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-border-subtle rounded-lg overflow-hidden bg-surface">
        {CORE_PRINCIPLES.map((item) => (
          <article
            key={item.index}
            className="p-6 sm:p-7 border-r border-b border-border-subtle flex flex-col justify-between gap-4"
          >
            <div>
              <div className="font-mono text-xs font-semibold text-accent mb-2">
                {item.index}
              </div>
              <h3 className="text-lg font-bold text-ink mb-2.5">{item.title}</h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {item.summary}
              </p>
            </div>
            <p className="pt-3 border-t border-border-subtle/70 text-xs text-ink font-medium leading-relaxed">
              Praktik langsung: <span className="font-normal text-ink-secondary">{item.practice}</span>
            </p>
          </article>
        ))}
      </div>

      <div className="mt-6 rounded-lg bg-surface-muted border border-border-subtle px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs sm:text-sm">
        <div className="text-ink font-semibold">
          Kebiasaan teknis yang disarankan di setiap proyek:
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-ink-secondary">
          <span>
            Mode Rencana: <kbd className="font-mono text-xs px-1.5 py-0.5 rounded bg-surface border border-border-strong text-ink">Shift + Tab</kbd> atau <code className="font-mono text-xs text-ink">/plan</code>
          </span>
          <span>
            Rujukan Berkas: <code className="font-mono text-xs text-ink">@docs/PRD.md</code>
          </span>
          <span>
            Pedoman Visual: <code className="font-mono text-xs text-ink">@uiux/DESIGN.md</code>
          </span>
        </div>
      </div>
    </section>
  );
};
