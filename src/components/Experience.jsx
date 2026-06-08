export default function Experience() {
  const experiences = [
    {
      company: 'ZI Systech Private Limited',
      title: 'QA Analyst',
      range: '2023 – Till Date',
      bullets: [
        'Designed and enhanced test plans and test cases for manual and automated testing.',
        'Executed Black Box, Regression, Smoke, Sanity, Functional, and System testing.',
        'Validated Salesforce, HTTP targets, Zapier, SOAP, and REST service API integrations.',
        'Performed manual SQL queries for backend validation and ensured data accuracy.',
        'Developed and maintained 1100+ reusable automation scripts.',
        'Built API automation using Rest Assured and executed API testing in Postman.',
        'Automated database validation by integrating SQL checks into Selenium and Playwright tests.',
        'Engineered scalable frameworks using POM, data-driven, TestNG, and keyword-driven methods.',
      ],
    },
  ]

  return (
    <div className="section-wrap">
      <div className="section-heading">
        <p className="eyebrow">Experience</p>
        <h2>Hands-on testing across UI, API, data, and delivery.</h2>
        <p>Practical experience delivering reliable automation and quality improvements.</p>
      </div>

      <div className="timeline">
        {experiences.map((e) => (
          <article key={e.company} className="timeline-card">
            <div className="timeline-head">
              <div>
                <h3>{e.company}</h3>
                <p>{e.title}</p>
              </div>
              <span>{e.range}</span>
            </div>

            <ul className="check-list two-column">
              {e.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  )
}
