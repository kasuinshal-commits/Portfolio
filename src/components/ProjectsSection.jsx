export default function ProjectsSection() {
  const projects = [
    {
      title: 'Automation Frameworks',
      desc: 'Designed and developed enterprise-grade Selenium (Java) and Playwright (TypeScript/JavaScript) automation frameworks leveraging TestNG, Page Object Model (POM), and data-driven testing methodologies.',
      tags: ['Java', 'TypeScript', 'JavaScript', 'Selenium', 'Playwright', 'TestNG', 'POM'],
      metric: '1100+ scripts',
    },
    {
      title: 'API Automation',
      desc: 'Automated GET, POST, PUT, and DELETE flows with Postman and Rest Assured to improve regression reliability.',
      tags: ['REST API', 'Postman', 'Rest Assured'],
      metric: 'REST coverage',
    },
    {
      title: 'Performance Checks',
      desc: 'Designed JMeter validation flows and API checks that support faster, repeatable quality feedback.',
      tags: ['JMeter', 'CI/CD', 'Reporting'],
      metric: 'Faster feedback',
    },
  ]

  return (
    <div className="section-wrap">
      <div className="section-heading">
        <p className="eyebrow">Projects</p>
        <h2>Work samples shaped like case studies.</h2>
        <p>A snapshot of what I have delivered: automation frameworks, API suites, and quality improvements.</p>
      </div>

      <div className="project-grid">
        {projects.map((p) => (
          <article key={p.title} className="project-card">
            <span className="project-metric">{p.metric}</span>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <div className="tag-row">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
