// Monogram badge for a compared tool. Side A is iris, side B is mint, everywhere on the compare pages.
export function ToolBadge({
  monogram,
  side,
  size = 'md',
  className = '',
}: {
  monogram: string;
  side: 'a' | 'b';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizes = {
    sm: 'h-8 w-8 rounded-lg text-sm',
    md: 'h-11 w-11 rounded-xl text-lg',
    lg: 'h-16 w-16 rounded-2xl text-2xl md:h-20 md:w-20 md:text-3xl',
  };
  const tone = side === 'a' ? 'bg-brand text-on-brand' : 'bg-accent text-on-accent';
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center font-display font-semibold ${sizes[size]} ${tone} ${className}`}
    >
      {monogram}
    </span>
  );
}
