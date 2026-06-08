import Navbar2 from './components/Navbar2'
import Hero from './components/Hero'
import Skills from './components/Skills'
import ProjectsSection from './components/ProjectsSection'
import About from './components/About'
import Experience from './components/Experience'
import Contact from './components/Contact'
import ResumeDrawer from './components/ResumeDrawer'
import useScrollReveal from './hooks/useScrollReveal'
import References from './components/References'

function App() {
  useScrollReveal()
  const resumeHighlights = [
    {
      title: 'Automation at scale',
      items: [
        'Developed and maintained 1100+ reusable Selenium + TestNG automation scripts',
        'Achieved 55% AI-assisted testing efficiency gain through framework optimization',
      ],
    },
    {
      title: 'API testing & integrations',
      items: [
        'Created API automation with Rest Assured and tested REST flows in Postman',
        'Validated integrations across Salesforce, HTTP targets, Zapier, SOAP, and REST APIs',
      ],
    },
    {
      title: 'Framework design',
      items: [
        'Engineered maintainable automation frameworks using POM, data-driven, and keyword-driven approaches',
        'Implemented SQL checks for backend validation and data reliability',
      ],
    },
    {
      title: 'Quality & delivery',
      items: [
        'Achieved strong requirement coverage using manual and automated strategies',
        'Executed SIT and UAT while resolving critical defects before release',
      ],
    },
  ]

  return (
    <div className="site-shell">
      <Navbar2 />

      <main>
        <section id="home" className="page-anchor" data-reveal>
          <Hero />
        </section>

        <section id="about" className="page-anchor" data-reveal>
          <About />
        </section>

        <section id="skills" className="page-anchor" data-reveal>
          <Skills />
        </section>

        <section id="experience" className="page-anchor" data-reveal>
          <Experience />
        </section>

        <section id="projects" className="page-anchor" data-reveal>
          <ProjectsSection />
        </section>

        <section className="resume-strip">
          <div className="section-wrap resume-strip__inner" data-reveal>
            <div>
              <p className="eyebrow">Resume snapshot</p>
              <h2>Proof points recruiters can scan fast.</h2>
            </div>
            <ResumeDrawer sections={resumeHighlights} />
          </div>
        </section>

        <section id="references" className="page-anchor" data-reveal>
          <References />
        </section>

        <section id="contact" className="page-anchor" data-reveal>
          <Contact />
        </section>
      </main>
    </div>
  )
}

export default App
