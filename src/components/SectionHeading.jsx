export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div>
      {eyebrow ? (
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)]/70 bg-white/60 dark:bg-black/10 px-4 py-1 text-sm">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          <span>{eyebrow}</span>
        </div>
      ) : null}

      <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">{title}</h2>
      {description ? (
        <p className="mt-2 text-[var(--text)] max-w-2xl">{description}</p>
      ) : null}
    </div>
  )
}

