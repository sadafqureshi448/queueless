export const UPLOADED_LOGO_PATH = '/assets/aistudio/QueueLess_Teal_Brand_Mark_b69390c0.png';

interface QueueLessLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function QueueLessLogo({ variant = 'dark', className = '' }: QueueLessLogoProps) {
  if (variant === 'light') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-xl bg-[#F7F9F1] px-4 py-2.5 shrink-0 ${className}`}
      >
        <img
          src={UPLOADED_LOGO_PATH}
          alt="QueueLess — Book • Track • Skip the Queue"
          className="h-20 sm:h-24 w-auto object-contain shrink-0"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center shrink-0 ${className}`}>
      <img
        src={UPLOADED_LOGO_PATH}
        alt="QueueLess — Book • Track • Skip the Queue"
        className="h-14 sm:h-16 md:h-[70px] w-auto object-contain shrink-0"
      />
    </span>
  );
}
