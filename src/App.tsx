import React, { useEffect, useState } from 'react'
import Layout from './components/Layout'
import ThreeScene from './components/ThreeScene'
import { bio } from './data/content'
import { allProjects, internship, publications } from './data/portfolioExtras'

const roles = ['Python developer', 'automation builder', 'curious problem solver']

function useTypingRole() {
  const [role, setRole] = useState('')

  useEffect(() => {
    let roleIndex = 0
    let characterIndex = 0
    let deleting = false
    let timeout: ReturnType<typeof setTimeout>
    const tick = () => {
      const current = roles[roleIndex]
      characterIndex += deleting ? -1 : 1
      setRole(current.slice(0, characterIndex))
      let delay = deleting ? 42 : 82
      if (!deleting && characterIndex === current.length) {
        deleting = true
        delay = 1250
      } else if (deleting && characterIndex === 0) {
        deleting = false
        roleIndex = (roleIndex + 1) % roles.length
        delay = 280
      }
      timeout = setTimeout(tick, delay)
    }
    timeout = setTimeout(tick, 420)
    return () => clearTimeout(timeout)
  }, [])

  return role
}

export default function App() {
  const role = useTypingRole()
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([])

  const makeRipple = (event: React.PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    const id = Date.now() + Math.random()
    setRipples(current => [...current.slice(-3), { id, x: event.clientX - bounds.left, y: event.clientY - bounds.top }])
    window.setTimeout(() => setRipples(current => current.filter(ripple => ripple.id !== id)), 1000)
  }

  return (
    <Layout>
      <header id="home" className="hero">
        <div className="hero-content container">
          <div className="hero-copy">
            <p className="eyebrow"><span className="availability-dot" /> OPEN TO ENTRY-LEVEL OPPORTUNITIES</p>
            <p className="hero-intro">Hello, I’m Reethu <span aria-hidden="true">✳</span></p>
            <h1 className="hero-title">Thoughtful code.<br /><span>Meaningful impact.</span></h1>
            <p className="role-line">Junior <span className="typed-role">{role}</span><span className="typing-cursor" aria-hidden="true">|</span></p>
            <p className="hero-description">MCA graduate building practical software with Python, automation and a human-first mindset. Ready to learn fast, contribute thoughtfully, and grow with a great team.</p>
            <div className="hero-actions">
              <a href="#projects" className="button button-primary">Explore my work <span aria-hidden="true">↗</span></a>
              <a href="#contact" className="button button-secondary">Let’s connect</a>
            </div>
            <div className="hero-proof"><span>Python</span><i /> <span>Software</span><i /> <span>Always learning</span></div>
          </div>
          <div className="hero-art" onPointerDown={makeRipple} aria-label="Interactive illustrated avatar. Click or tap to make a ripple.">
            <div className="art-label"><span>01 — A LITTLE ABOUT ME</span><span>✳</span></div>
            <div className="avatar-frame"><div className="avatar-halo" /><ThreeScene />
              {ripples.map(ripple => <span className="water-ripple" key={ripple.id} style={{ left: ripple.x, top: ripple.y }} />)}
            </div>
            <div className="avatar-note"><span className="note-mark">✦</span><span>Curious by nature.<br /><strong>Developer by choice.</strong></span></div>
          </div>
        </div>
        <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
      </header>

      <main>
        <section id="about" className="section container">
          <div className="section-heading"><div><p className="eyebrow">01 / THE PERSON BEHIND THE CODE</p><h2>Grounded in learning.<br /><span>Focused on what’s next.</span></h2></div><p className="section-aside">A fresh perspective, a solid foundation, and the drive to make useful things.</p></div>
          <div className="about-grid">
            <article className="info-card about-summary"><span className="card-index">A / PROFILE</span><h3>Ready to make a difference.</h3><p>{bio.summary}</p></article>
            <article className="info-card"><span className="card-index">B / TOOLKIT</span><h3>Tools I work with</h3><ul className="skill-list">{bio.skills.map(skill => <li key={skill}><span>↗</span>{skill}</li>)}</ul></article>
            <article className="info-card education-card"><span className="card-index">C / EDUCATION</span><h3>Built on a strong foundation.</h3><p>{bio.education}</p><span className="education-stamp">MCA<br />+ BCA</span></article>
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <div className="container">
            <div className="section-heading"><div><p className="eyebrow">02 / THINGS I’VE MADE</p><h2>Small steps.<br /><span>Real-world thinking.</span></h2></div><p className="section-aside">A selection of projects where I put ideas into practice and learned by building.</p></div>
            <div className="projects-grid">{allProjects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-card-top"><span className="card-index">PROJECT / {String(index + 1).padStart(2, '0')}</span><span className="project-arrow">↗</span></div>
                <h3>{project.title}</h3><p>{project.description}</p>
                <div className="project-tags">{project.tech.map(technology => <span className="tech-tag" key={technology}>{technology}</span>)}</div>
                {'url' in project && <a className="text-link" href={project.url} target="_blank" rel="noreferrer">View repository <span>↗</span></a>}
              </article>
            ))}</div>
          </div>
        </section>

        <section id="publications" className="section container">
          <div className="section-heading"><div><p className="eyebrow">03 / RESEARCH & IDEAS</p><h2>Curiosity, <span>in print.</span></h2></div><p className="section-aside">Exploring the questions behind technology and its impact on people.</p></div>
          <div className="publication-list">{publications.map((paper, index) => (
            <article className="publication-card" key={paper.title}><span className="publication-number">0{index + 1}</span><div><p className="card-index">{paper.venue} · {paper.date}</p><h3>{paper.title}</h3><p>{paper.description}</p></div><a className="publication-link" href={paper.url} target="_blank" rel="noreferrer" aria-label={`${paper.linkLabel}: ${paper.title}`}>↗</a></article>
          ))}</div>
        </section>

        <section id="internship" className="section experience-section"><div className="container">
          <div className="section-heading"><div><p className="eyebrow">04 / EXPERIENCE</p><h2>Learning by <span>doing.</span></h2></div></div>
          <article className="experience-card"><div className="experience-date"><span>INTERNSHIP</span><strong>2026</strong></div><div className="experience-content"><p className="card-index">{internship.organization} · {internship.dates}</p><h3>{internship.title}</h3><p>{internship.description}</p><div className="project-tags">{internship.tech.map(technology => <span className="tech-tag" key={technology}>{technology}</span>)}</div></div></article>
        </div></section>

        <section id="contact" className="contact-section container"><div className="contact-card"><div><p className="eyebrow">05 / YOUR NEXT TEAMMATE?</p><h2>Let’s make<br /><span>good things happen.</span></h2><p>Looking for a motivated junior developer? I’d love to hear what your team is building.</p></div><div className="contact-actions"><a className="button button-light" href="mailto:reethushivkumarth@gmail.com">Say hello <span>↗</span></a><a className="contact-social" href="https://github.com/reethu-s123" target="_blank" rel="noreferrer">Find me on GitHub ↗</a></div><span className="contact-spark" aria-hidden="true">✳</span></div></section>
      </main>
      <footer className="footer"><div className="container footer-inner"><a className="footer-brand" href="#home">REETHU S. <span>✳</span></a><span>Built with curiosity & a lot of Python.</span><span>© 2026 Reethu S</span></div></footer>
    </Layout>
  )
}
