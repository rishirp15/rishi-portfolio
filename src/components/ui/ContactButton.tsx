interface ContactButtonProps {
  label?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  target?: string;
  rel?: string;
}

export function ContactButton({
  label = 'Contact Me',
  href = '#contact',
  onClick,
  className = '',
  target,
  rel,
}: ContactButtonProps) {
  const baseClass = `contact-pill-btn inline-flex items-center justify-center rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer ${className}`;

  if (onClick && !href) {
    return (
      <button type="button" onClick={onClick} className={baseClass}>
        {label}
      </button>
    );
  }

  return (
    <a href={href} onClick={onClick} target={target} rel={rel} className={baseClass}>
      {label}
    </a>
  );
}
