export default function About() {
  const facts = [
    { k: 'Focus', v: 'QA Automation & Quality Engineering' },
    { k: 'Tools', v: 'Playwright + Selenium' },
    { k: 'Languages', v: 'Java, TypeScript, JavaScript' },
    { k: 'Delivery', v: 'CI/CD & Scalable Frameworks' },
  ]

  return (
    <div className="section-wrap split-section">
      <div>
        <p className="eyebrow">About</p>
        <h2>Building reliable automation that accelerates software delivery.</h2>

        <p className="section-lede">
          Results-driven QA Automation Engineer with 3+ years of experience
          designing, developing, and maintaining scalable test automation
          frameworks using Playwright and Selenium. Skilled in end-to-end web
          automation, API testing, CI/CD integration, and quality engineering
          practices that improve release confidence, reduce manual effort, and
          ensure high-quality software delivery.
        </p>

        <div className="fact-grid">
          {facts.map((x) => (
            <div key={x.k} className="fact-card">
              <span>{x.k}</span>
              <strong>{x.v}</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="feature-panel">
        <h3>What I Bring</h3>

        <ul className="check-list">
          <li>1100+ reusable automation scripts across Selenium & Playwright</li>
          <li>Custom framework development using POM and Data-Driven approaches</li>
          <li>Cross-browser testing with Playwright and Selenium Grid</li>
          <li>API automation using Postman and Rest Assured</li>
          <li>SQL-backed validation for end-to-end data verification</li>
          <li>CI/CD integration with Jenkins and GitHub Actions</li>
          <li>Maintainable, scalable, and production-ready test architecture</li>
        </ul>
      </div>
    </div>
  )
}