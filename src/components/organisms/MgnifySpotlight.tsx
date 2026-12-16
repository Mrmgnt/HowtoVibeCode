import React from 'react';
import { MGNIFY_URL } from '../../data/vibeStages';
import { useAppDispatch } from '../../store/hooks';
import { setActiveStageId, setPlanningMethod } from '../../store/slices/uiSlice';
import { Icon } from '../atoms/Icon';

const MGNIFY_STEPS = [
  'Tuliskan deskripsi awal ide aplikasi beserta masalah yang ingin diselesaikan.',
  'Jawab pertanyaan terarah mengenai target pengguna, platform, dan pilihan teknologi.',
  'Dapatkan dokumen PRD utuh berisi arsitektur sistem, skema basis data, dan milestone.',
  'Sempurnakan bagian tertentu lewat percakapan langsung lalu simpan ke folder proyek.',
];

export const MgnifySpotlight: React.FC = () => {
  const dispatch = useAppDispatch();

  const handleOpenStageOneGuide = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    dispatch(setActiveStageId(1));
    dispatch(setPlanningMethod('mgnify'));
    const el = document.getElementById('tahap-1');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top, behavior: 'smooth' });
      window.history.replaceState(null, '', '#tahap-1');
    }
  };

  return (
    <section id="mgnify" className="w-full py-8 sm:py-12 scroll-mt-24">
      <div className="rounded-3xl bg-gradient-to-br from-accent-soft/85 via-surface to-surface ring-1 ring-accent/20 p-7 sm:p-10 lg:p-12 shadow-[0_18px_48px_-24px_rgba(173,46,25,0.14)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold text-accent mb-3">
              <span className="w-6 h-6 rounded-full bg-white p-1 ring-1 ring-black/10 inline-flex items-center justify-center shrink-0 shadow-sm">
                <img
                  src="/logos/mgnify.svg"
                  alt=""
                  width={18}
                  height={18}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </span>
              <span>Rujukan Alat Bantu Perencanaan PRD</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-extrabold text-ink tracking-tight leading-snug">
              Gunakan{' '}
              <span className="font-serif italic font-normal text-accent text-[1.12em]">
                mgnify by Razki
              </span>{' '}
              untuk Menyusun PRD Tanpa Mulai dari Nol
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-ink-secondary leading-relaxed">
              Banyak proyek terhambat di tahap awal karena bingung harus menulis spesifikasi apa kepada AI. Anda dapat langsung memakai{' '}
              <strong className="font-semibold text-ink">mgnify by Razki</strong> (PRDPlanner) untuk mengubah catatan ide sederhana menjadi dokumen kebutuhan produk (PRD) yang rapi dan siap dibaca oleh Antigravity, Codex, Windsurf, maupun Claude Code.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={MGNIFY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold bg-accent text-on-accent shadow-[0_2px_10px_-2px_rgba(173,46,25,0.35),inset_0_1px_0_rgba(255,255,255,0.18)] hover:bg-accent-hover hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-4px_rgba(173,46,25,0.4)] transition-all duration-200"
              >
                <span>Coba mgnify by Razki</span>
                <Icon
                  name="external"
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href="#tahap-1"
                onClick={handleOpenStageOneGuide}
                className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-semibold text-ink hover:bg-surface-muted/80 transition-colors"
              >
                <span>Lihat cara pakainya di Tahap 01</span>
                <Icon
                  name="arrow-down"
                  className="w-4 h-4 text-ink-tertiary transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-ink"
                />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-border-subtle/80">
            <h3 className="text-xs font-semibold text-ink-tertiary mb-4">
              Empat langkah terpandu di dalam mgnify
            </h3>
            <ol className="space-y-4">
              {MGNIFY_STEPS.map((step, index) => (
                <li key={step} className="flex items-baseline gap-3.5">
                  <span className="font-serif italic text-2xl text-accent leading-none shrink-0 w-5">
                    {index + 1}.
                  </span>
                  <span className="text-sm text-ink-secondary leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
