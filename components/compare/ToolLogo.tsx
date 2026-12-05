import { logos, type LogoId } from './logos';

// A tool's full official logo (icon + wordmark). Letters follow the text colour.
export function ToolLogo({ logo, className = '' }: { logo: LogoId; className?: string }) {
  const { Logo } = logos[logo];
  return <Logo className={className} />;
}
