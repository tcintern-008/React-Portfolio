function Button({ children, href, variant = 'primary', type = 'button' }) {
  const baseClasses =
    'inline-flex items-center gap-2 px-7 py-3.5 rounded-lg text-sm font-medium transition';

  const variantClasses =
    variant === 'primary'
      ? 'bg-accent text-neutral-900 hover:bg-accent2 hover:-translate-y-0.5'
      : 'border border-neutral-300 hover:border-accent hover:text-accent';

  if (href) {
    return (
      <a href={href} className={`${baseClasses} ${variantClasses}`}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={`${baseClasses} ${variantClasses}`}>
      {children}
    </button>
  );
}

export default Button;
