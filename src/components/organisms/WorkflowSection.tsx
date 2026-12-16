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
    <section id="panduan-tahap" className="w-full py-12 sm:py-16 scroll-mt-24">
      <div className="pb-8 mb-10 border-b border-border-subtle flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-accent">
            Langkah Pengerjaan Berurutan
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight mt-1">
            Delapan Tahap{' '}
            <span className="font-serif italic font-normal text-accent">
              Pengembangan Aplikasi
            </span>
          </h2>
        </div>
        <p className="text-sm text-ink-secondary max-w-md leading-relaxed">
          Ikuti panduan dari Tahap 01 hingga Tahap 08. Setiap bab memuat perangkat yang dipakai, berkas keluaran, serta templat prompt siap salin.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <aside
          aria-label="Daftar lompat cepat 8 tahap"
          className="lg:col-span-3 lg:sticky lg:top-24"
        >
          <div className="text-xs font-semibold text-ink-tertiary mb-3 hidden lg:block">
            Daftar Tahapan
          </div>
          <div className="flex lg:flex-col gap-1.5 lg:gap-0.5 overflow-x-auto pb-2 lg:pb-0 lg:border-l lg:border-border-subtle">
            {VIBE_STAGES.map((stage) => {
              const isCurrent = activeStageId === stage.number;
              return (
                <button
                  key={stage.number}
                  type="button"
                  onClick={() => scrollToStage(stage.number, stage.anchorId)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`min-h-[44px] py-2 px-3.5 lg:pl-4 rounded-full lg:rounded-none lg:rounded-r-xl text-left inline-flex items-baseline gap-2.5 text-xs sm:text-sm shrink-0 transition-all duration-200 lg:-ml-[1px] lg:border-l-2 ${
                    isCurrent
                      ? 'bg-surface lg:bg-accent-soft/45 text-ink font-semibold ring-1 ring-accent/40 lg:ring-0 lg:border-accent shadow-sm lg:shadow-none'
                      : 'text-ink-secondary hover:text-ink hover:bg-surface-muted/50 lg:border-transparent'
                  }`}
                >
                  <span
                    className={`font-serif italic text-base leading-none shrink-0 ${
                      isCurrent ? 'text-accent' : 'text-ink-tertiary'
                    }`}
                  >
                    {stage.code}
                  </span>
                  <span className="truncate">{stage.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="lg:col-span-9 divide-y divide-border-subtle/80">
          {VIBE_STAGES.map((stage, idx) => (
            <article
              key={stage.number}
              id={stage.anchorId}
              className={`scroll-mt-24 ${idx === 0 ? 'pb-12 sm:pb-14' : 'py-12 sm:py-14'}`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-4 mb-4">
                <div className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="font-serif italic text-4xl sm:text-5xl text-accent leading-none select-none"
                  >
                    {stage.code}
                  </span>
                  <div>
                    <div className="text-xs font-medium text-ink-tertiary mb-0.5">
                      {stage.phaseGroup}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight">
                      {stage.title}
                    </h3>
                  </div>
                </div>

                {stage.isOptional && <Badge tone="dashed">Tahap Opsional</Badge>}
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-5">
                {stage.tools.map((tool) => (
                  <ToolBadge key={tool} name={tool} />
                ))}
              </div>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed mb-5 max-w-3xl">
                {stage.summary}
              </p>

              <div className="inline-flex flex-wrap items-center gap-2 rounded-xl bg-surface-muted/75 px-4 py-2.5 mb-6 text-xs sm:text-sm">
                <Icon name="doc" className="w-4 h-4 text-accent shrink-0" />
                <span className="font-semibold text-ink">Keluaran tahap ini:</span>
                <span className="text-ink-secondary">{stage.deliverable}</span>
              </div>

              <div className="mb-7">
                <h4 className="text-xs font-semibold text-ink-tertiary mb-2.5">
                  Catatan pelaksanaan
                </h4>
                <ul className="space-y-2">
                  {stage.checklist.map((point) => (
                    <li
                      key={point}
                      className="flex items-baseline gap-2.5 text-sm text-ink-secondary leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-accent/80 shrink-0 translate-y-[-2px]"
                      />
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
                    className="inline-flex flex-wrap gap-1 p-1 rounded-2xl bg-surface-muted/90 ring-1 ring-border-subtle mb-5"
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
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all duration-200 ${
                        planningMethod === 'mgnify'
                          ? 'bg-surface text-ink shadow-sm'
                          : 'text-ink-secondary hover:text-ink'
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full bg-white p-0.5 ring-1 ring-black/10 inline-flex items-center justify-center shrink-0">
                        <img
                          src="/logos/mgnify.svg"
                          alt=""
                          width={14}
                          height={14}
                          className="w-full h-full object-contain"
                        />
                      </span>
                      <span>Terpandu di mgnify by Razki</span>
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
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                        planningMethod === 'manual'
                          ? 'bg-surface text-ink shadow-sm'
                          : 'text-ink-secondary hover:text-ink'
                      }`}
                    >
                      Tulis Prompt Manual di LLM
                    </button>
                  </div>

                  {planningMethod === 'mgnify' ? (
                    <div
                      id="panel-mgnify"
                      role="tabpanel"
                      aria-labelledby="tab-mgnify"
                      className="rounded-2xl bg-surface ring-1 ring-border-subtle/90 shadow-[0_6px_24px_-14px_rgba(20,20,19,0.08)] p-6"
                    >
                      <h4 className="text-base font-bold text-ink">
                        Menyusun PRD Otomatis bersama mgnify by Razki
                      </h4>
                      <p className="text-sm text-ink-secondary leading-relaxed mt-2">
                        Buka{' '}
                        <strong className="font-semibold text-ink">mgnify by Razki</strong>, ceritakan gambaran singkat aplikasi yang ingin dibangun, lalu jawab pertanyaan klarifikasi yang muncul. Setelah dokumen PRD selesai disusun, simpan hasilnya ke berkas{' '}
                        <code className="font-mono text-xs text-ink">docs/PRD.md</code> di folder proyek Anda.
                      </p>
                      <div className="mt-5">
                        <a
                          href={MGNIFY_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-ink text-canvas shadow-[0_2px_8px_-2px_rgba(20,20,19,0.28)] hover:-translate-y-0.5 hover:shadow-[0_6px_16px_-4px_rgba(20,20,19,0.32)] transition-all duration-200"
                        >
                          <span>Mulai Buat PRD di mgnify by Razki</span>
                          <Icon
                            name="external"
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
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
