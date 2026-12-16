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
      <div className="rounded-lg border-2 border-accent/60 bg-surface p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold text-accent mb-3">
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
              <span>Rujukan alat bantu perencanaan PRD</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
              Anda Dapat Menggunakan mgnify by Razki untuk Menyusun PRD
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-secondary leading-relaxed">
              Banyak proyek terhambat di tahap awal karena bingung harus menulis spesifikasi apa kepada AI. Untuk mempercepat Tahap 01, Anda dapat langsung menggunakan{' '}
              <strong className="font-semibold text-ink">mgnify by Razki</strong> (PRDPlanner). Alat ini memandu Anda mengubah catatan ide sederhana menjadi dokumen kebutuhan produk (PRD) yang rapi dan siap dibaca oleh agen pengkodean seperti Antigravity, Codex, Windsurf, maupun Claude Code.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={MGNIFY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-md text-sm font-semibold bg-accent text-on-accent hover:bg-accent-hover transition-colors"
              >
                <span>Buka mgnify by Razki</span>
                <Icon name="external" className="w-4 h-4" />
              </a>

              <a
                href="#tahap-1"
                onClick={handleOpenStageOneGuide}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-md text-sm font-semibold bg-canvas text-ink border border-border-strong hover:bg-surface-muted transition-colors"
              >
                <span>Lihat Panduan di Tahap 01</span>
                <Icon name="arrow-down" className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg bg-canvas border border-border-subtle p-5 sm:p-6">
            <h3 className="text-sm font-bold text-ink mb-3">
              Alur penyusunan PRD di dalam mgnify:
            </h3>
            <ol className="space-y-3">
              {MGNIFY_STEPS.map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-xs sm:text-sm text-ink-secondary">
                  <span className="font-mono text-xs font-bold text-accent bg-accent-soft px-2 py-0.5 rounded shrink-0 mt-0.5">
                    0{index + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
