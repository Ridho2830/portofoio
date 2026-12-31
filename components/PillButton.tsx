import { ArrowRightIcon } from './Icons';

interface PillButtonProps {
  href: string;
  label: string;
  variant?: 'primary' | 'secondary';
  download?: boolean;
  external?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
}

export function PillButton({
  href,
  label,
  variant = 'primary',
  download = false,
  external = false,
  size = 'md',
  className = '',
  onClick
}: PillButtonProps) {
  const sizeClasses =
    size === 'sm'
      ? 'px-5 py-2.5 text-sm'
      : size === 'lg'
        ? 'px-8 py-4 text-base'
        : 'px-6 py-3.5 text-sm md:text-[15px]';

  const variantClasses =
    variant === 'primary'
      ? 'bg-accent text-accent-fg border border-accent hover:bg-primary hover:border-primary hover:text-primary-fg'
      : 'bg-surface text-primary border border-line hover:border-line-strong hover:bg-bg';

  return (
    <a
      href={href}
      onClick={onClick}
      download={download || undefined}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full font-medium transition-colors duration-200 ${sizeClasses} ${variantClasses} ${className}`}
    >
      <span>{label}</span>
      <ArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
    </a>
  );
}
