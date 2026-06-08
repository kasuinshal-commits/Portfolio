export default function Contact() {
  const contacts = [
    { label: 'Phone', value: '+91-7045111316', href: 'tel:+917045111316' },
    { label: 'Email', value: 'inshalkasu@gmail.com', href: 'mailto:inshalkasu@gmail.com' },
    { label: 'LinkedIn', value: 'inshal-kasu', href: 'https://www.linkedin.com/in/inshal-kasu' },
  ]

  return (
    <div className="section-wrap contact-section">
      <div>
        <p className="eyebrow">Contact</p>
        <h2>Ready to improve release confidence?</h2>
        <p className="section-lede">Reach out for QA Automation, framework design, and testing opportunities.</p>
      </div>

      <div className="contact-grid">
        {contacts.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith('http') ? '_blank' : undefined}
            rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
            className="contact-card"
          >
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </a>
        ))}
      </div>
    </div>
  )
}
