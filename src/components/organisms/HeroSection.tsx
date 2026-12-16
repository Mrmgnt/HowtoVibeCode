import React from 'react';
import { MGNIFY_URL } from '../../data/vibeStages';
import { useAppDispatch } from '../../store/hooks';
import { setActiveStageId } from '../../store/slices/uiSlice';
import { Button } from '../atoms/Button';
import { Icon } from '../atoms/Icon';
import { ALL_SHOWCASE_TOOLS, getToolLogo } from '../atoms/ToolBadge';
import { PipelineMap } from '../molecules/PipelineMap';

export const HeroSection: React.FC = () => {
  const dispatch = useAppDispatch();

  const handleStartReading = () => {
    dispatch(setActiveStageId(1));
    const el = document.getElementById('tahap-1');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top, behavior: 'smooth' });
      window.history.replaceState(null, '', '#tahap-1');
    }
  };

  return (
    <section
      id="alur-kerja"
      className="w-full pt-10 sm:pt-14 lg:pt-20 pb-12 sm:pb-16 scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12 sm:mb-14">
        <div className="lg:col-span-8">
          <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-ink tracking-tight leading-[1.12]">
            Panduan Membangun Aplikasi Web{' '}
            <span className="font-serif italic font-normal text-accent">
              Secara Terarah
            </span>{' '}
            Bersama Agen AI
          </h1>
          <p className="mt-5 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl">
            Vibe Code disusun oleh Razki sebagai pegangan praktis mengembangkan perangkat lunak dari nol hingga siap rilis. Setiap tahap diatur berurutan mulai dari perumusan dokumen PRD, perancangan antarmuka, sampai pengujian akhir.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button variant="primary" onClick={handleStartReading}>
              <span>Mulai dari Tahap 01</span>
              <Icon
                name="arrow-down"
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </Button>

            <a
              href={MGNIFY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold bg-surface text-ink ring-1 ring-border-strong/45 shadow-[0_1px_3px_rgba(20,20,19,0.05)] hover:bg-surface-muted/70 hover:ring-border-strong/80 hover:-translate-y-0.5 transition-all duration-200"
            >
              <span className="w-5 h-5 rounded-full bg-white p-0.5 ring-1 ring-black/10 inline-flex items-center justify-center shrink-0">
                <img
                  src="/logos/mgnify.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="w-full h-full object-contain"
                />
              </span>
              <span>Susun PRD di mgnify by Razki</span>
              <Icon
                name="external"
                className="w-3.5 h-3.5 text-ink-tertiary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
              />
            </a>
          </div>
        </div>

        <aside
          aria-label="Ringkasan dokumen panduan"
          className="lg:col-span-4 lg:border-l lg:border-border-subtle lg:pl-8 space-y-4"
        >
          <div>
            <div className="text-xs font-medium text-ink-tertiary">Disusun oleh</div>
            <div className="text-sm font-bold text-ink mt-0.5">Razki (MagnetDev / RazDev)</div>
          </div>
          <div className="pt-3 border-t border-border-subtle/70">
            <div className="text-xs font-medium text-ink-tertiary">Struktur Pengerjaan</div>
            <div className="text-sm font-bold text-ink mt-0.5">7 Tahap Inti + 1 Pengujian Opsional</div>
          </div>
          <div className="pt-3 border-t border-border-subtle/70">
            <div className="text-xs font-medium text-ink-tertiary">Rujukan Perencanaan PRD</div>
            <a
              href={MGNIFY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline underline-offset-4 mt-0.5"
            >
              <span>mgnify by Razki (PRDPlanner)</span>
              <Icon name="external" className="w-3.5 h-3.5" />
            </a>
          </div>
        </aside>
      </div>

      <PipelineMap />

      <div className="mt-12 pt-8 border-t border-border-subtle/70">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
          <h2 className="text-sm font-bold text-ink">
            Ekosistem Perangkat AI & Teknologi yang Digunakan
          </h2>
          <span className="text-xs text-ink-tertiary">
            Perencanaan, desain UI/UX, agen kode, hingga rilis produksi
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {ALL_SHOWCASE_TOOLS.map((item) => {
            const meta = getToolLogo(item.name);
            return (
              <div
                key={item.name}
                className="inline-flex items-center gap-2 rounded-full bg-surface/85 ring-1 ring-border-subtle/90 pl-2 pr-3.5 py-1.5 transition-all duration-200 hover:bg-surface hover:-translate-y-0.5 hover:shadow-sm"
              >
                {meta && (
                  <span
                    className={`w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0 ${
                      meta.needsLightPlate ? 'bg-white p-0.5 ring-1 ring-black/10' : ''
                    }`}
                  >
                    <img
                      src={meta.logo}
                      alt=""
                      width={18}
                      height={18}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </span>
                )}
                <span className="text-xs font-semibold text-ink">{item.name}</span>
                <span className="text-[11px] text-ink-tertiary">{item.role}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
