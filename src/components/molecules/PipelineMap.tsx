import React from 'react';
import { CODING_AGENTS, VIBE_STAGES } from '../../data/vibeStages';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setActiveStageId } from '../../store/slices/uiSlice';
import { Badge } from '../atoms/Badge';

export const PipelineMap: React.FC = () => {
  const dispatch = useAppDispatch();
  const activeStageId = useAppSelector((state) => state.ui.activeStageId);

  const stageOne = VIBE_STAGES[0];
  const stageTwo = VIBE_STAGES[1];
  const implementationStages = VIBE_STAGES.slice(2);

  const jumpToStage = (stageNumber: number, anchorId: string) => {
    dispatch(setActiveStageId(stageNumber));
    const el = document.getElementById(anchorId);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top, behavior: 'smooth' });
      window.history.replaceState(null, '', `#${anchorId}`);
    }
  };

  return (
    <div
      aria-label="Peta arsitektur 8 tahap pengembangan aplikasi"
      className="w-full rounded-lg border border-border-subtle bg-surface p-5 sm:p-7 lg:p-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-5 mb-6 border-b border-border-subtle">
        <div>
          <p className="font-mono text-xs font-semibold text-accent">
            Skema alur kerja 01 - 08
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-ink mt-0.5">
            Peta Tahapan Vibe Coding
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-ink-secondary">
          Pilih salah satu tahap untuk membuka penjelasan dan templat prompt.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-11 gap-3 md:gap-4 items-stretch">
        <button
          type="button"
          onClick={() => jumpToStage(stageOne.number, stageOne.anchorId)}
          aria-pressed={activeStageId === stageOne.number}
          className={`md:col-span-5 text-left rounded-lg p-4 sm:p-5 border transition-colors min-h-[44px] flex flex-col justify-between ${
            activeStageId === stageOne.number
              ? 'border-accent bg-accent-soft/50'
              : 'border-border-strong/60 bg-canvas hover:bg-surface-muted'
          }`}
        >
          <div className="flex items-center justify-between gap-3 mb-2">
            <span className="inline-flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-ink text-canvas font-mono text-xs font-bold inline-flex items-center justify-center">
                1
              </span>
              <span className="font-bold text-base text-ink">Perencanaan (PRD)</span>
            </span>
            <span className="font-mono text-xs text-accent font-semibold">Tahap 01</span>
          </div>
          <p className="text-xs sm:text-sm text-ink-secondary mb-3">
            Merumuskan kebutuhan fitur, alur pengguna, dan skema basis data.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {stageOne.tools.map((tool) => (
              <span
                key={tool}
                className={`px-2 py-0.5 rounded text-xs font-medium border ${
                  tool.includes('mgnify')
                    ? 'bg-accent text-on-accent border-accent font-semibold'
                    : 'bg-surface text-ink-secondary border-border-subtle'
                }`}
              >
                {tool}
              </span>
            ))}
          </div>
        </button>

        <div
          aria-hidden="true"
          className="md:col-span-1 flex md:flex-col items-center justify-center py-1 md:py-0 text-ink-tertiary"
        >
          <span className="hidden md:block font-mono text-lg font-bold">&rarr;</span>
          <span className="md:hidden font-mono text-base font-bold">&darr;</span>
        </div>

        <button
          type="button"
          onClick={() => jumpToStage(stageTwo.number, stageTwo.anchorId)}
          aria-pressed={activeStageId === stageTwo.number}
          className={`md:col-span-5 text-left rounded-lg p-4 sm:p-5 border transition-colors min-h-[44px] flex flex-col justify-between ${
            activeStageId === stageTwo.number
              ? 'border-accent bg-accent-soft/50'
              : 'border-border-strong/60 bg-canvas hover:bg-surface-muted'
          }`}
        >
          <div className="flex items-center justify-between gap-3 mb-2">
            <span className="inline-flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-ink text-canvas font-mono text-xs font-bold inline-flex items-center justify-center">
                2
              </span>
              <span className="font-bold text-base text-ink">Desain UI/UX</span>
            </span>
            <span className="font-mono text-xs text-ink-tertiary">uiux/DESIGN.md</span>
          </div>
          <p className="text-xs sm:text-sm text-ink-secondary mb-3">
            Menyusun tata letak layar dan pedoman arah visual sebelum pengkodean.
          </p>
          <div className="flex flex-wrap gap-1.5">
            <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-ink text-canvas">
              Google Stitch
            </span>
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-surface text-ink-secondary border border-border-subtle">
              Figma AI / Claude Design
            </span>
          </div>
        </button>
      </div>

      <div aria-hidden="true" className="my-4 px-2">
        <div className="hidden md:flex items-center">
          <div className="w-16 border-l-2 border-b-2 border-border-strong h-5 rounded-bl-md ml-6" />
          <div className="flex-1 border-t-2 border-border-strong -mt-5 mr-16 relative">
            <span className="absolute -left-2 top-2.5 text-xs font-mono text-ink-tertiary bg-surface px-1.5">
              lanjut ke implementasi kode &darr;
            </span>
          </div>
        </div>
        <div className="md:hidden flex items-center justify-center text-ink-tertiary font-mono text-xs py-1">
          &darr; Masuk ke tahap implementasi kode
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        {implementationStages.map((stage) => {
          const isSelected = activeStageId === stage.number;
          return (
            <button
              key={stage.number}
              type="button"
              onClick={() => jumpToStage(stage.number, stage.anchorId)}
              aria-pressed={isSelected}
              className={`text-left rounded-lg p-3.5 border transition-colors min-h-[44px] flex flex-col justify-between ${
                stage.isOptional ? 'border-dashed' : 'border-solid'
              } ${
                isSelected
                  ? 'border-accent bg-accent-soft/50'
                  : 'border-border-strong/70 bg-canvas hover:bg-surface-muted'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`w-7 h-7 rounded-full font-mono text-xs font-bold inline-flex items-center justify-center ${
                      stage.isOptional
                        ? 'border-2 border-dashed border-ink text-ink bg-surface'
                        : 'bg-ink text-canvas'
                    }`}
                  >
                    {stage.number}
                  </span>
                  {stage.isOptional ? (
                    <Badge tone="dashed">Opsional</Badge>
                  ) : (
                    <span aria-hidden="true" className="hidden lg:inline font-mono text-xs text-ink-tertiary">
                      {stage.number === 7 ? '- - >' : '--->'}
                    </span>
                  )}
                </div>
                <div className="font-bold text-sm text-ink leading-snug">
                  {stage.shortTitle}
                </div>
                <p className="text-xs text-ink-secondary mt-1 leading-relaxed">
                  {stage.number === 3 && 'Implementasi komponen UI'}
                  {stage.number === 4 && 'API, ORM, & basis data'}
                  {stage.number === 5 && 'Koneksi data nyata ke UI'}
                  {stage.number === 6 && 'Sesi login & proteksi rute'}
                  {stage.number === 7 && 'Build bersih & rilis publik'}
                  {stage.number === 8 && 'Uji alur & audit kualitas'}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t-2 border-border-strong/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <span className="text-xs font-mono font-medium text-ink-tertiary">
          Agen eksekutor tahap 03 - 08:
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {CODING_AGENTS.map((agent) => (
            <span
              key={agent}
              className="px-3 py-1 rounded-md text-xs font-semibold bg-surface-muted text-ink border border-border-subtle"
            >
              {agent}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
