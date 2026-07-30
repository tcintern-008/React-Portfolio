function Button({ children, href, variant = 'primary', type = 'button', onClick }) {
  const baseClasses =
    'inline-flex items-center gap-2 px-6 py-3 rounded-md text-sm font-medium transition-colors duration-200';

  const variantClasses =
    variant === 'primary'
      ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-accent dark:hover:bg-accent dark:hover:text-white'
      : 'border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-accent hover:text-accent';

  if (href) {
    return (
      <a href={href} onClick={onClick} className={`${baseClasses} ${variantClasses}`}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`${baseClasses} ${variantClasses}`}>
      {children}
    </button>
  );
}

export default Button;
