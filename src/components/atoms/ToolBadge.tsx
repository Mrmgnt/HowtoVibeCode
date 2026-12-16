import React from 'react';

interface ToolMeta {
  logo: string;
  needsLightPlate?: boolean;
}

const TOOL_LOGOS: Record<string, ToolMeta> = {
  'mgnify by Razki': { logo: '/logos/mgnify.svg', needsLightPlate: true },
  ChatGPT: { logo: '/logos/chatgpt.svg' },
  Gemini: { logo: '/logos/gemini.svg' },
  Antigravity: { logo: '/logos/antigravity.svg' },
  DeepSeek: { logo: '/logos/deepseek.svg' },
  Claude: { logo: '/logos/claude.svg' },
  'Claude Design': { logo: '/logos/claude.svg' },
  'Claude Code': { logo: '/logos/claudecode.svg' },
  Codex: { logo: '/logos/codex.svg' },
  Windsurf: { logo: '/logos/windsurf.svg', needsLightPlate: true },
  'Google Stitch': { logo: '/logos/stitch.svg' },
  'Figma AI': { logo: '/logos/figma.svg' },
  React: { logo: '/logos/react.svg' },
  'Next.js': { logo: '/logos/nextjs.svg' },
  TypeScript: { logo: '/logos/typescript.svg' },
  'Tailwind CSS': { logo: '/logos/tailwindcss.svg' },
  'Redux Toolkit': { logo: '/logos/redux.svg' },
  PostgreSQL: { logo: '/logos/postgresql.svg' },
  Docker: { logo: '/logos/docker.svg' },
  GitHub: { logo: '/logos/github.svg', needsLightPlate: true },
  Vercel: { logo: '/logos/vercel.svg', needsLightPlate: true },
};

interface ToolBadgeProps {
  name: string;
  highlight?: boolean;
  size?: 'sm' | 'md';
}

export const ToolBadge: React.FC<ToolBadgeProps> = ({
  name,
  highlight = false,
  size = 'md',
}) => {
  const meta = TOOL_LOGOS[name];
  const isHighlight = highlight || name === 'mgnify by Razki';

  const padClass =
    size === 'sm' ? 'pl-1.5 pr-2.5 py-1 text-xs gap-1.5' : 'pl-2 pr-3 py-1 text-xs gap-2';
  const toneClass = isHighlight
    ? 'bg-accent-soft text-accent-soft-ink ring-1 ring-accent/30 font-semibold'
    : 'bg-surface/90 text-ink ring-1 ring-border-subtle/90 font-medium';

  return (
    <span className={`inline-flex items-center rounded-full ${padClass} ${toneClass}`}>
      {meta && (
        <span
          className={`inline-flex items-center justify-center rounded-full shrink-0 ${
            size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'
          } ${meta.needsLightPlate ? 'bg-white p-0.5 ring-1 ring-black/10' : ''}`}
        >
          <img
            src={meta.logo}
            alt=""
            width={18}
            height={18}
            className="w-full h-full object-contain"
          />
        </span>
      )}
      <span>{name}</span>
    </span>
  );
};

export const ALL_SHOWCASE_TOOLS = [
  { name: 'mgnify by Razki', role: 'PRD Planner' },
  { name: 'ChatGPT', role: 'Perencanaan' },
  { name: 'Gemini', role: 'LLM & Agen' },
  { name: 'DeepSeek', role: 'Perencanaan' },
  { name: 'Claude', role: 'Perencanaan' },
  { name: 'Google Stitch', role: 'Desain UI/UX' },
  { name: 'Figma AI', role: 'Desain UI/UX' },
  { name: 'Antigravity', role: 'Agen Kode' },
  { name: 'Codex', role: 'Agen Kode' },
  { name: 'Windsurf', role: 'Agen Kode' },
  { name: 'Claude Code', role: 'Agen Kode' },
  { name: 'React', role: 'Frontend' },
  { name: 'Next.js', role: 'Fullstack' },
  { name: 'TypeScript', role: 'Bahasa' },
  { name: 'Tailwind CSS', role: 'Styling' },
  { name: 'Redux Toolkit', role: 'State' },
  { name: 'PostgreSQL', role: 'Basis Data' },
  { name: 'Docker', role: 'Kontainer' },
  { name: 'GitHub', role: 'Repositori' },
  { name: 'Vercel', role: 'Deployment' },
] as const;

export function getToolLogo(name: string): ToolMeta | undefined {
  return TOOL_LOGOS[name];
}
