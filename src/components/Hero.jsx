export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-art" aria-hidden="true">
        <div className="dot-field" />
        <div className="code-panel">
          <div className="panel-bar">
            <span />
            <span />
            <span />
          </div>
          <div className="code-lines">
            <i style={{ width: '72%' }} />
            <i style={{ width: '48%' }} />
            <i style={{ width: '88%' }} />
            <i style={{ width: '58%' }} />
          </div>
        </div>
      </div>

      <div className="section-wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">QA Automation Engineer</p>
          <h1>Inshal Kasu</h1>
          <p className="hero-lede">
            I build automation frameworks that help teams ship cleaner releases,
            faster feedback, and fewer surprises.
          </p>

          <div className="hero-actions">
            <a
              href="/Resume.pdf"
              download
              className="btn btn-primary"
              aria-label="Download resume PDF"
            >
              Download Resume
            </a>
            <a
              href="https://www.linkedin.com/in/inshal-kasu"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              LinkedIn
            </a>
          </div>

          <div className="tool-row" aria-label="Core tools">
            {['Selenium', 'Playwright', 'Appium', 'Jenkins'].map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>

        <aside className="hero-card" aria-label="Profile summary" data-reveal>
          <div className="portrait-card">
            <div className="portrait-ring" aria-hidden="true">
              <img
                src="/profile.jpg"
                alt="Inshal Kasu profile photo"
                className="hero-profile-img"
                loading="eager"
              />
            </div>
            <p>
              Automation coverage with clean reporting, CI readiness, and
              maintainable test architecture.
            </p>
          </div>
          <div className="hero-stats">
            <div>
              <strong>1100+</strong>
              <span>Reusable scripts</span>
            </div>
            <div>
              <strong>55%</strong>
              <span>AI-assisted testing efficiency gain</span>
            </div>
            <div>
              <strong>3+ yrs</strong>
              <span>QA experience</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
