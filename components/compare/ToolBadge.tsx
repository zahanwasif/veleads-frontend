import { logos, type LogoId } from './logos';

// The tool's official icon on a white tile. A thin ring in the side's colour (iris for A, mint for B)
// ties it to the colours used for that tool across the compare pages.
export function ToolBadge({
  logo,
  side,
  size = 'md',
  className = '',
}: {
  logo: LogoId;
  side: 'a' | 'b';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizes = {
    sm: 'h-8 w-8 rounded-lg p-1.5',
    md: 'h-11 w-11 rounded-xl p-2',
    lg: 'h-16 w-16 rounded-2xl p-3 md:h-20 md:w-20 md:p-3.5',
  };
  const ring = side === 'a' ? 'ring-brand/40' : 'ring-accent/60';
  const { Mark, badgeDark } = logos[logo];
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center ring-2 ${badgeDark ? 'bg-[#0b0b0b] text-white' : 'bg-surface text-text'} ${ring} ${sizes[size]} ${className}`}
    >
      <Mark className="h-full w-full" />
    </span>
  );
}
