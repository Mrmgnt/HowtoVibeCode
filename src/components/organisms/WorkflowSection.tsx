import React, { useEffect } from 'react';
import { MGNIFY_URL, VIBE_STAGES } from '../../data/vibeStages';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setActiveStageId, setPlanningMethod } from '../../store/slices/uiSlice';
import { Badge } from '../atoms/Badge';
import { Icon } from '../atoms/Icon';
import { ToolBadge } from '../atoms/ToolBadge';
import { PromptBlock } from '../molecules/PromptBlock';

export const WorkflowSection: React.FC = () => {
  const dispatch = useAppDispatch();
  const activeStageId = useAppSelector((state) => state.ui.activeStageId);
  const planningMethod = useAppSelector((state) => state.ui.planningMethod);

  useEffect(() => {
    const handleScroll = () => {
      const probe = window.scrollY + 180;
      let current = VIBE_STAGES[0].number;
      for (const stage of VIBE_STAGES) {
        const el = document.getElementById(stage.anchorId);
        if (el && probe >= el.offsetTop) {
          current = stage.number;
        }
      }
      dispatch(setActiveStageId(current));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dispatch]);

  const scrollToStage = (stageNumber: number, anchorId: string) => {
    dispatch(setActiveStageId(stageNumber));
    const el = document.getElementById(anchorId);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top, behavior: 'smooth' });
      window.history.replaceState(null, '', `#${anchorId}`);
    }
  };

  const handlePlanningTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const next = planningMethod === 'mgnify' ? 'manual' : 'mgnify';
      dispatch(setPlanningMethod(next));
      const targetId = next === 'mgnify' ? 'tab-mgnify' : 'tab-manual';
      document.getElementById(targetId)?.focus();
    }
  };

  return (
    <section id="panduan-tahap" className="w-full py-10 sm:py-16 scroll-mt-24">
      <div className="pb-6 mb-8 sm:mb-10 border-b border-border-subtle flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs font-semibold text-accent">
            Langkah pengerjaan berurutan
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-1">
            Delapan Tahap Pengembangan Aplikasi
          </h2>
        </div>
        <p className="text-sm text-ink-secondary max-w-md">
          Ikuti urutan dari Tahap 01 hingga Tahap 08. Setiap tahap dilengkapi logo perangkat, keluaran berkas yang diharapkan, dan contoh prompt siap salin.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside
          aria-label="Daftar lompat cepat 8 tahap"
          className="lg:col-span-3 lg:sticky lg:top-24 rounded-lg border border-border-subtle bg-surface p-3"
        >
          <div className="font-mono text-xs font-semibold text-ink-tertiary px-2.5 py-1.5 mb-1">
            Indeks tahapan
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1.5">
            {VIBE_STAGES.map((stage) => {
              const isCurrent = activeStageId === stage.number;
              return (
                <button
                  key={stage.number}
                  type="button"
                  onClick={() => scrollToStage(stage.number, stage.anchorId)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`min-h-[44px] px-2.5 py-2 rounded-md text-left flex items-center gap-2.5 text-xs sm:text-sm transition-colors ${
                    isCurrent
                      ? 'bg-accent text-on-accent font-semibold'
                      : 'text-ink-secondary hover:text-ink hover:bg-surface-muted'
                  }`}
                >
                  <span className="font-mono text-xs shrink-0">{stage.code}</span>
                  <span className="truncate">{stage.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="lg:col-span-9 space-y-8 sm:space-y-10">
          {VIBE_STAGES.map((stage) => (
            <article
              key={stage.number}
              id={stage.anchorId}
              className={`scroll-mt-24 rounded-lg border bg-surface p-5 sm:p-8 ${
                stage.isOptional
                  ? 'border-dashed border-border-strong'
                  : 'border-border-subtle'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-border-subtle">
                <div className="flex items-center gap-3">
                  <span
                    className={`w-9 h-9 rounded-md font-mono text-sm font-bold inline-flex items-center justify-center ${
                      stage.isOptional
                        ? 'border-2 border-dashed border-ink text-ink bg-canvas'
                        : 'bg-ink text-canvas'
                    }`}
                  >
                    {stage.code}
                  </span>
                  <div>
                    <div className="font-mono text-xs text-ink-tertiary">
                      {stage.phaseGroup}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-ink">
                      {stage.title}
                    </h3>
                  </div>
                </div>

                {stage.isOptional && <Badge tone="dashed">Tahap Opsional</Badge>}
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="text-xs font-medium text-ink-tertiary mr-1">
                  Perangkat & teknologi:
                </span>
                {stage.tools.map((tool) => (
                  <ToolBadge key={tool} name={tool} />
                ))}
              </div>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed mb-5">
                {stage.summary}
              </p>

              <div className="rounded-md bg-surface-muted border border-border-subtle px-4 py-3 mb-6 text-xs sm:text-sm">
                <span className="font-semibold text-ink">Hasil tahap ini: </span>
                <span className="text-ink-secondary">{stage.deliverable}</span>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-bold text-ink mb-2.5">
                  Poin penting yang perlu diperhatikan:
                </h4>
                <ul className="space-y-2">
                  {stage.checklist.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs font-bold text-accent mt-1 shrink-0"
                      >
                        &bull;
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {stage.number === 1 ? (
                <div>
                  <div
                    role="tablist"
                    aria-label="Pilihan cara menyusun PRD pada Tahap 01"
                    className="flex flex-wrap gap-2 mb-4"
                  >
                    <button
                      id="tab-mgnify"
                      type="button"
                      role="tab"
                      aria-selected={planningMethod === 'mgnify'}
                      aria-controls="panel-mgnify"
                      tabIndex={planningMethod === 'mgnify' ? 0 : -1}
                      onClick={() => dispatch(setPlanningMethod('mgnify'))}
                      onKeyDown={handlePlanningTabKeyDown}
                      className={`min-h-[44px] px-4 py-2 rounded-md text-xs sm:text-sm font-semibold border transition-colors ${
                        planningMethod === 'mgnify'
                          ? 'bg-accent text-on-accent border-accent'
                          : 'bg-canvas text-ink border-border-strong hover:bg-surface-muted'
                      }`}
                    >
                      Opsi A: Gunakan mgnify by Razki
                    </button>
                    <button
                      id="tab-manual"
                      type="button"
                      role="tab"
                      aria-selected={planningMethod === 'manual'}
                      aria-controls="panel-manual"
                      tabIndex={planningMethod === 'manual' ? 0 : -1}
                      onClick={() => dispatch(setPlanningMethod('manual'))}
                      onKeyDown={handlePlanningTabKeyDown}
                      className={`min-h-[44px] px-4 py-2 rounded-md text-xs sm:text-sm font-semibold border transition-colors ${
                        planningMethod === 'manual'
                          ? 'bg-accent text-on-accent border-accent'
                          : 'bg-canvas text-ink border-border-strong hover:bg-surface-muted'
                      }`}
                    >
                      Opsi B: Tulis Prompt Manual di LLM
                    </button>
                  </div>

                  {planningMethod === 'mgnify' ? (
                    <div
                      id="panel-mgnify"
                      role="tabpanel"
                      aria-labelledby="tab-mgnify"
                      className="rounded-lg border border-border-subtle bg-canvas p-5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded bg-white p-1 ring-1 ring-black/10 inline-flex items-center justify-center shrink-0">
                          <img
                            src="/logos/mgnify.svg"
                            alt=""
                            width={18}
                            height={18}
                            loading="lazy"
                            className="w-full h-full object-contain"
                          />
                        </span>
                        <h4 className="text-base font-bold text-ink">
                          Menyusun PRD Terpandu melalui mgnify by Razki
                        </h4>
                      </div>
                      <p className="text-sm text-ink-secondary leading-relaxed mt-2.5">
                        Apabila Anda ingin menghasilkan dokumen PRD lengkap tanpa menyusun struktur prompt secara manual, buka{' '}
                        <strong className="font-semibold text-ink">mgnify by Razki</strong>. Masukkan gambaran singkat aplikasi yang ingin dibangun, jawab pertanyaan klarifikasi otomatis, lalu unduh atau salin hasil PRD Markdown ke dalam berkas{' '}
                        <code className="font-mono text-xs text-ink">docs/PRD.md</code> di proyek Anda.
                      </p>
                      <div className="mt-4">
                        <a
                          href={MGNIFY_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold bg-ink text-canvas hover:opacity-90 transition-opacity"
                        >
                          <span>Mulai Buat PRD di mgnify by Razki</span>
                          <Icon name="external" className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div
                      id="panel-manual"
                      role="tabpanel"
                      aria-labelledby="tab-manual"
                    >
                      {stage.prompts.map((prompt) => (
                        <PromptBlock key={prompt.id} prompt={prompt} />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {stage.prompts.map((prompt) => (
                    <PromptBlock key={prompt.id} prompt={prompt} />
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
