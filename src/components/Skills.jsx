export default function Skills() {
  const skills = [
    'Playwright',
    'Selenium',
    'Appium',
    'TestNG',
    'Cucumber BDD',
    'Rest API',
    'Postman',
    'JMeter',
    'SQL',
    'Java',
    'JavaScript',
    'CI/CD Pipeline',
    'Jenkins',
    'Azure DevOps',
    'Docker',
    'Git',
    'HTML/CSS',
  ]

  return (
    <div className="section-wrap">
      <div className="section-heading">
        <p className="eyebrow">Skills</p>
        <h2>Automation toolkit for reliable releases.</h2>
        <p>
          Tooling and technologies used to build scalable automation and deliver
          reliable software.
        </p>
      </div>

      <div className="skill-cloud">
        {skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </div>
  )
}
