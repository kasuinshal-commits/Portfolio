export default function Button({ variant = 'primary', className = '', ...props }) {
  const base =
    'inline-flex items-center justify-center rounded-lg px-5 py-3 transition-colors hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/50';

  const variants = {
    primary:
      'bg-[var(--accent)] text-white shadow-[var(--shadow)] hover:opacity-95',
    secondary:
      'border border-[var(--border)]/70 bg-white/60 dark:bg-black/10 text-[var(--text-h)]',
    ghost:
      'bg-transparent border border-[var(--border)]/70 text-[var(--text-h)]',
  };

  return (
    <button
      className={`${base} ${variants[variant] ?? variants.primary} ${className}`}
      {...props}
    />
  );
}

