import React from 'react';
import { VIBE_STAGES } from '../../data/vibeStages';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setActiveStageId } from '../../store/slices/uiSlice';

export const PipelineMap: React.FC = () => {
  const dispatch = useAppDispatch();
  const activeStageId = useAppSelector((state) => state.ui.activeStageId);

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
    <div aria-label="Peta arsitektur 8 tahap pengembangan aplikasi" className="w-full">
      <figure className="rounded-2xl bg-white p-4 sm:p-8 shadow-[0_16px_44px_-20px_rgba(20,20,19,0.12)] ring-1 ring-black/[0.06]">
        <img
          src="/images/vibe-code-flow.png"
          alt="Diagram alur 8 tahap Vibe Code: 1. Planning (ChatGPT, Gemini, DeepSeek, Claude), 2. Design UI/UX (Google Stitch), dilanjutkan 3. Frontend, 4. Backend, 5. Integrate API & Connect Frontend, 6. Implement Auth, 7. Deployment, dan 8. Testing (Optional) menggunakan Gemini, Codex, Windsurf, dan Claude Code."
          width={1024}
          height={448}
          fetchpriority="high"
          className="w-full max-w-[1024px] mx-auto h-auto object-contain"
        />
        <figcaption className="mt-4 pt-3 border-t border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-neutral-500">
          <span>Bagan arsitektur kerja delapan tahap Vibe Code</span>
          <span className="text-neutral-600 font-medium">
            Pilih salah satu nomor tahap di bawah untuk langsung menuju panduan
          </span>
        </figcaption>
      </figure>

      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
        {VIBE_STAGES.map((stage) => {
          const isSelected = activeStageId === stage.number;
          return (
            <button
              key={stage.number}
              type="button"
              onClick={() => jumpToStage(stage.number, stage.anchorId)}
              aria-pressed={isSelected}
              className={`group text-left rounded-xl px-3.5 py-3 min-h-[56px] transition-all duration-200 hover:-translate-y-0.5 ${
                isSelected
                  ? 'bg-surface text-ink shadow-[0_6px_18px_-8px_rgba(20,20,19,0.16)] ring-1 ring-accent/55'
                  : 'bg-surface/60 hover:bg-surface text-ink-secondary hover:text-ink ring-1 ring-border-subtle/80'
              }`}
            >
              <div className="flex items-baseline justify-between gap-1">
                <span
                  className={`font-serif italic text-2xl leading-none transition-colors ${
                    isSelected ? 'text-accent' : 'text-ink-tertiary group-hover:text-accent'
                  }`}
                >
                  {stage.code}
                </span>
                {stage.isOptional && (
                  <span className="text-[10px] font-medium text-ink-tertiary">
                    Opsional
                  </span>
                )}
              </div>
              <div className="mt-1.5 text-xs font-semibold text-ink leading-snug">
                {stage.shortTitle}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
