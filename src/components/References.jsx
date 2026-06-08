export default function References() {
  const references = [
    {
      name: 'Huzefa Kapadia',
      title: 'Production Incharge at Sogolytics',
      href: 'https://www.linkedin.com/in/huzefa-kapadia-673b45190?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    },
    {
      name: 'Nayan Amrutkar',
      title: 'QA Manager at Zi Systech',
      href: 'https://www.linkedin.com/in/nayan-amrutkar-621316225?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    },
  ]

  return (
    <div className="section-wrap">
      <div className="section-heading" data-reveal>
        <h2>Professional references.</h2>
      </div>

      <div className="project-grid" data-reveal>
        {references.map((r) => (
          <a
            key={r.name}
            href={r.href}
            target="_blank"
            rel="noreferrer"
            className="contact-card"
            aria-label={`Open LinkedIn reference for ${r.name}`}
          >
            <strong style={{ color: 'var(--navy)' }}>{r.name}</strong>
            <span style={{ color: 'var(--muted)', fontSize: 12, fontWeight: 900, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              {r.title}
            </span>
            <p style={{ margin: '12px 0 0', color: 'var(--muted)', lineHeight: 1.6 }}>
              See my professional profile on LinkedIn
            </p>
          </a>
        ))}
      </div>
    </div>
  )
}

