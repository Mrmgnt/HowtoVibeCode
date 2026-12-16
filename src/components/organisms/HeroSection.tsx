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
      className="w-full pt-8 sm:pt-12 lg:pt-16 pb-10 sm:pb-14 scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-10 sm:mb-12">
        <div className="lg:col-span-7">
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-ink tracking-tight leading-[1.15]">
            Vibe Code: Panduan Terstruktur Membangun Aplikasi Web Bersama Agen AI
          </h1>
          <p className="mt-5 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl">
            Vibe Code disusun oleh Razki sebagai pegangan praktis bagi siapa saja yang ingin mengembangkan perangkat lunak secara terarah. Alur kerjanya membagi proses pembangunan produk menjadi delapan tahap yang jelas, mulai dari perumusan dokumen PRD, perancangan UI/UX, hingga aplikasi siap dirilis ke publik.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button variant="primary" onClick={handleStartReading}>
              <span>Pelajari Tahap 01</span>
              <Icon name="arrow-down" className="w-4 h-4" />
            </Button>

            <a
              href={MGNIFY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-4 py-2.5 rounded-md text-sm font-semibold bg-surface text-ink border border-border-strong hover:bg-surface-muted transition-colors"
            >
              <span className="w-5 h-5 rounded bg-white p-0.5 ring-1 ring-black/10 inline-flex items-center justify-center shrink-0">
                <img
                  src="/logos/mgnify.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="w-full h-full object-contain"
                />
              </span>
              <span>Susun PRD dengan mgnify by Razki</span>
              <Icon name="external" className="w-4 h-4" />
            </a>
          </div>
        </div>

        <aside
          aria-label="Ringkasan dokumen panduan"
          className="lg:col-span-5 rounded-lg border border-border-subtle bg-surface-muted/70 p-5 sm:p-6"
        >
          <div className="font-mono text-xs font-semibold text-ink-tertiary pb-3 mb-4 border-b border-border-subtle">
            Ringkasan panduan Vibe Code
          </div>
          <dl className="space-y-3 text-sm">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-ink-tertiary font-medium">Penyusun</dt>
              <dd className="text-ink font-semibold sm:text-right">Razki (MagnetDev / RazDev)</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 pt-2 border-t border-border-subtle/70">
              <dt className="text-ink-tertiary font-medium">Cakupan Alur</dt>
              <dd className="text-ink font-semibold sm:text-right">7 Tahap Inti + 1 Tahap Pengujian</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 pt-2 border-t border-border-subtle/70">
              <dt className="text-ink-tertiary font-medium">Alat Bantu PRD</dt>
              <dd className="sm:text-right">
                <a
                  href={MGNIFY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent font-semibold underline underline-offset-4 hover:opacity-85"
                >
                  mgnify by Razki (PRDPlanner)
                </a>
              </dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 pt-2 border-t border-border-subtle/70">
              <dt className="text-ink-tertiary font-medium">Standar Antarmuka</dt>
              <dd className="text-ink font-semibold sm:text-right">DESIGN.md + Filter Anti-Slop</dd>
            </div>
          </dl>
        </aside>
      </div>

      <PipelineMap />

      <div className="mt-8 rounded-lg border border-border-subtle bg-surface p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-border-subtle">
          <h2 className="text-base font-bold text-ink">
            Perangkat AI & Teknologi yang Digunakan dalam Vibe Code
          </h2>
          <span className="font-mono text-xs text-ink-tertiary">
            {ALL_SHOWCASE_TOOLS.length} perangkat ekosistem
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2.5">
          {ALL_SHOWCASE_TOOLS.map((item) => {
            const meta = getToolLogo(item.name);
            return (
              <div
                key={item.name}
                className="flex items-center gap-2.5 rounded-md border border-border-subtle bg-canvas px-3 py-2.5"
              >
                {meta && (
                  <span
                    className={`w-7 h-7 rounded-md inline-flex items-center justify-center shrink-0 ${
                      meta.needsLightPlate
                        ? 'bg-white p-1 ring-1 ring-black/10'
                        : 'bg-surface p-1 border border-border-subtle'
                    }`}
                  >
                    <img
                      src={meta.logo}
                      alt=""
                      width={22}
                      height={22}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </span>
                )}
                <div className="min-w-0">
                  <div className="text-xs font-bold text-ink truncate">{item.name}</div>
                  <div className="text-[11px] text-ink-tertiary truncate">{item.role}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
