interface QueueLessLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function QueueLessLogo({ variant = 'dark', className = '' }: QueueLessLogoProps) {
  const isLight = variant === 'light';
  const primaryMark = isLight ? '#FFFFFF' : '#0B1E36';
  const accentMark = isLight ? '#2DD4BF' : '#0D9488';
  const secondaryBar = isLight ? '#94A3B8' : '#64748B';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimalist Q-shaped queue progression ring + forward arrow stroke */}
        <rect
          x="2"
          y="2"
          width="28"
          height="28"
          rx="8"
          fill={isLight ? 'rgba(255,255,255,0.08)' : '#F0FDFA'}
          stroke={isLight ? 'rgba(45,212,191,0.35)' : '#CCFBF1'}
          strokeWidth="1.25"
        />
        {/* Ordered queue bars shifting smoothly toward exit */}
        <line x1="8.5" y1="11" x2="15.5" y2="11" stroke={secondaryBar} strokeWidth="2.4" strokeLinecap="round" />
        <line x1="8.5" y1="16" x2="19.5" y2="16" stroke={primaryMark} strokeWidth="2.4" strokeLinecap="round" />
        <line x1="8.5" y1="21" x2="13.5" y2="21" stroke={secondaryBar} strokeWidth="2.4" strokeLinecap="round" />
        {/* Forward teal progression arrow (skip the queue) */}
        <path
          d="M19 11L24 16L19 21"
          stroke={accentMark}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-[var(--font-display)] text-[1.1875rem] font-bold tracking-[-0.025em]">
        <span style={{ color: primaryMark }}>Queue</span>
        <span style={{ color: accentMark }}>Less</span>
      </span>
    </span>
  );
}
