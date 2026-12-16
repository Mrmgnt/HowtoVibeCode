import React from 'react';
import { PromptTemplate } from '../../data/vibeStages';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setPromptCopyFeedback } from '../../store/slices/uiSlice';
import { Icon } from '../atoms/Icon';

interface PromptBlockProps {
  prompt: PromptTemplate;
}

export const PromptBlock: React.FC<PromptBlockProps> = ({ prompt }) => {
  const dispatch = useAppDispatch();
  const copiedPromptId = useAppSelector((state) => state.ui.copiedPromptId);
  const copyStatus = useAppSelector((state) => state.ui.copyStatus);

  const isThisPromptActive = copiedPromptId === prompt.id;
  const isCopied = isThisPromptActive && copyStatus === 'copied';
  const isError = isThisPromptActive && copyStatus === 'error';

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(prompt.content);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = prompt.content;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (!ok) throw new Error('Clipboard unavailable');
      }
      dispatch(setPromptCopyFeedback({ id: prompt.id, status: 'copied' }));
      window.setTimeout(() => {
        dispatch(setPromptCopyFeedback({ id: null, status: 'idle' }));
      }, 2600);
    } catch {
      dispatch(setPromptCopyFeedback({ id: prompt.id, status: 'error' }));
    }
  };

  return (
    <div className="rounded-2xl bg-surface ring-1 ring-border-subtle/90 shadow-[0_6px_24px_-14px_rgba(20,20,19,0.08)] overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 bg-surface-muted/55 border-b border-border-subtle/70">
        <div>
          <div className="text-xs font-semibold text-ink">{prompt.label}</div>
          <p className="text-xs text-ink-tertiary mt-0.5">{prompt.contextNote}</p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className={`min-h-[44px] py-2 px-4 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all duration-200 active:scale-[0.97] shrink-0 ${
            isCopied
              ? 'bg-accent text-on-accent shadow-sm'
              : 'bg-surface text-ink ring-1 ring-border-subtle shadow-sm hover:ring-border-strong/60 hover:-translate-y-0.5'
          }`}
        >
          <Icon name={isCopied ? 'check' : 'copy'} className="w-3.5 h-3.5" />
          <span>{isCopied ? 'Tersalin' : 'Salin Prompt'}</span>
        </button>
      </div>

      <div aria-live="polite" className="sr-only">
        {isCopied ? `Prompt ${prompt.label} berhasil disalin ke papan klip.` : ''}
        {isError ? 'Penyalinan otomatis ditolak peramban. Silakan blok dan salin teks secara manual.' : ''}
      </div>

      {isError && (
        <div
          role="alert"
          className="px-5 py-2.5 text-xs font-medium bg-accent-soft text-accent-soft-ink border-b border-accent/25"
        >
          Izin papan klip tidak tersedia di peramban ini. Silakan pilih teks di bawah lalu tekan Ctrl+C.
        </div>
      )}

      <pre className="p-5 sm:p-6 text-xs sm:text-[13px] font-mono text-ink leading-[1.75] whitespace-pre-wrap break-words">
        {prompt.content}
      </pre>
    </div>
  );
};
