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
    <div className="rounded-lg border border-border-subtle bg-canvas overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 bg-surface-muted border-b border-border-subtle">
        <div>
          <div className="text-xs font-mono font-semibold text-ink">{prompt.label}</div>
          <p className="text-xs text-ink-secondary mt-0.5">{prompt.contextNote}</p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className={`min-h-[44px] px-3.5 py-2 rounded-md text-xs font-semibold inline-flex items-center justify-center gap-2 border transition-colors shrink-0 ${
            isCopied
              ? 'bg-accent text-on-accent border-accent'
              : 'bg-surface text-ink border-border-strong hover:bg-canvas'
          }`}
        >
          <Icon name={isCopied ? 'check' : 'copy'} className="w-4 h-4" />
          <span>{isCopied ? 'Prompt tersalin' : 'Salin Prompt'}</span>
        </button>
      </div>

      <div aria-live="polite" className="sr-only">
        {isCopied ? `Prompt ${prompt.label} berhasil disalin ke papan klip.` : ''}
        {isError ? 'Penyalinan otomatis ditolak peramban. Silakan blok dan salin teks secara manual.' : ''}
      </div>

      {isError && (
        <div
          role="alert"
          className="px-4 py-2 text-xs font-medium bg-accent-soft text-accent-soft-ink border-b border-accent/30"
        >
          Izin papan klip tidak tersedia di peramban ini. Silakan pilih teks di bawah lalu tekan Ctrl+C.
        </div>
      )}

      <pre className="p-4 sm:p-5 text-xs sm:text-sm font-mono text-ink leading-relaxed whitespace-pre-wrap break-words">
        {prompt.content}
      </pre>
    </div>
  );
};

