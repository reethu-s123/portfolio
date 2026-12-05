import React, { useEffect, useRef, useState } from 'react'
import Layout from './components/Layout'
import AvatarPortrait from './components/AvatarPortrait'
import { bio } from './data/content'
import { allProjects, internship, publications } from './data/portfolioExtras'

const roles = ['Junior Python Developer', 'Python Developer', 'Entry-Level Software Engineer']
const serviceNowTools = ['Incident Management', 'Flow Designer', 'ACLs', 'App Engine Studio', 'Tables & Forms']
const toolkits = [
  { title: 'Programming', items: ['Python', 'Java', 'C', 'JavaScript', 'TypeScript', 'SQL', 'Object-Oriented Programming', 'Data Structures and Algorithms (Fundamentals)'] },
  { title: 'Backend and Web', items: ['Django', 'Flask', 'REST APIs', 'Celery', 'Redis', 'Django Channels', 'WebSockets', 'React.js', 'HTML', 'CSS'] },
  { title: 'Databases', items: ['PostgreSQL', 'MySQL', 'SQL'] },
  { title: 'Machine Learning and Data', items: ['Machine Learning', 'Deep Learning', 'Federated Learning', 'NLP', 'Scikit-learn', 'PyTorch', 'OpenCV', 'NumPy', 'Pandas', 'Apache Spark (PySpark)'] },
  { title: 'Testing, Debugging and Release', items: ['Bug Fixing', 'Debugging', 'Model Evaluation and Validation', 'Docker', 'Docker Compose', 'Nginx', 'Vercel Deployment', 'Technical Documentation'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'ServiceNow (ITSM, Incident Management)', 'VS Code', 'PyCharm', 'Jupyter'] },
]
const achievements = [
  'Participated in Google Cloud Agentic AI Day, powered by Hack2Skill, exploring Agentic AI concepts and contributing ideas for real-world problem-solving.',
  'Participated in the Agamya Cyber Tech Hackathon, demonstrating problem-solving, teamwork, and technical skills in a competitive environment.',
]

function useTypingRole() {
  const [role, setRole] = useState(roles[0])
  useEffect(() => {
    let roleIndex = 0
    let characterIndex = roles[0].length
    let deleting = true
    let timeout: ReturnType<typeof setTimeout>
    const tick = () => {
      const current = roles[roleIndex]
      characterIndex += deleting ? -1 : 1
      setRole(current.slice(0, characterIndex))
      let delay = deleting ? 38 : 72
      if (!deleting && characterIndex === current.length) { deleting = true; delay = 1450 }
      else if (deleting && characterIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 260 }
      timeout = setTimeout(tick, delay)
    }
    timeout = setTimeout(tick, 1450)
    return () => clearTimeout(timeout)
  }, [])
  return role
}

function useAvatarTracking(frameRef: React.RefObject<HTMLDivElement>) {
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const portrait = frame.querySelector<HTMLElement>('.avatar-motion')
    if (!portrait) return

    const pointer = { x: 0, y: 0, active: false }
    const current = { x: 0, y: 0, rotateX: 0, rotateY: 0 }
    let animation = 0
    let eyeUpdate = 0
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches

    const onMove = (event: PointerEvent) => {
      if (coarsePointer || event.pointerType === 'touch') return
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.y = 1 - (event.clientY / window.innerHeight) * 2
      pointer.active = true
    }
    const onLeave = () => { pointer.active = false; pointer.x = 0; pointer.y = 0 }
    const animate = () => {
      const targetX = pointer.active ? pointer.x : 0
      const targetY = pointer.active ? pointer.y : 0
      const ease = 0.075
      current.x += (targetX * 11 - current.x) * ease
      current.y += (-targetY * 9 - current.y) * ease
      current.rotateY += (targetX * 9 - current.rotateY) * ease
      current.rotateX += (targetY * 6 - current.rotateX) * ease
      portrait.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) rotateX(${current.rotateX}deg) rotateY(${current.rotateY}deg)`
      if (eyeUpdate++ % 2 === 0) {
        setEyePosition({ x: targetX * 3.2, y: -targetY * 2.5 })
      }
      animation = window.requestAnimationFrame(animate)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)
    animation = window.requestAnimationFrame(animate)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
      window.cancelAnimationFrame(animation)
    }
  }, [frameRef])
  return eyePosition
}

export default function App() {
  const role = useTypingRole()
  const avatarFrame = useRef<HTMLDivElement>(null)
  const eyePosition = useAvatarTracking(avatarFrame)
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
            <p className="hero-intro">Hello, I’m</p><h1 className="hero-name">Reethu S.</h1>
            <p className="role-line"><span className="typed-role">{role}</span><span className="typing-cursor" aria-hidden="true">|</span></p>
            <p className="hero-description">MCA graduate building practical software with Python, automation and a human-first mindset. Ready to learn fast, contribute thoughtfully, and grow with a great team.</p>
            <div className="hero-actions"><a href="#projects" className="button button-primary">Explore my work <span aria-hidden="true">↗</span></a><a href="#contact" className="button button-secondary">Let’s connect</a></div>
            <div className="hero-proof"><span>Python</span><i /><span>Software</span><i /><span>Always learning</span></div>
          </div>
          <div className="hero-art" onPointerDown={makeRipple} aria-label="Interactive portrait of Reethu. Move your cursor to see the portrait follow.">
            <div className="art-label"><span>A LITTLE ABOUT ME</span><span>✳</span></div>
            <div className="avatar-frame" ref={avatarFrame}>
              <div className="avatar-halo" aria-hidden="true" />
              <div className="avatar-motion"><AvatarPortrait eyeX={eyePosition.x} eyeY={eyePosition.y} /></div>
              {ripples.map(ripple => <span className="water-ripple" key={ripple.id} style={{ left: ripple.x, top: ripple.y }} />)}
            </div>
            <div className="avatar-note"><span className="note-mark">✦</span><span>Curious by nature.<br /><strong>Developer by choice.</strong></span></div>
          </div>
        </div>
        <a className="scroll-cue" href="#tools">SCROLL TO EXPLORE <span>↓</span></a>
      </header>

      <main>
        <section id="tools" className="section container tools-section"><div className="section-heading"><div><p className="eyebrow">PRACTICAL EXPERIENCE</p><h2>Tools I Work With</h2></div><p className="section-aside">ServiceNow tools and workflows I’ve explored hands-on.</p></div><div className="service-tools">{serviceNowTools.map(tool => <span className="service-tool" key={tool}><span aria-hidden="true">✳</span>{tool}</span>)}</div></section>
        <section id="about" className="section container about-section"><div className="section-heading"><div><p className="eyebrow">A LITTLE ABOUT ME</p><h2>About Me</h2></div></div><article className="about-card"><div className="about-card-mark" aria-hidden="true">✳</div><div><h3>Ready to make a difference.</h3><p>{bio.summary}</p></div></article></section>
        <section id="toolkits" className="section toolkit-section"><div className="container"><div className="section-heading"><div><p className="eyebrow">MY DEVELOPMENT TOOLKIT</p><h2>Toolkits and Languages</h2></div><p className="section-aside">A growing set of languages, frameworks and tools I use to turn ideas into working software.</p></div><div className="toolkit-grid">{toolkits.map(group => <article className="toolkit-card" key={group.title}><h3>{group.title}</h3><div className="toolkit-pills">{group.items.map(item => <span className="toolkit-pill" key={item}>{item}</span>)}</div></article>)}</div></div></section>
        <section id="education" className="section container education-section"><div className="section-heading"><div><p className="eyebrow">ACADEMIC FOUNDATION</p><h2>Education</h2></div></div><div className="education-grid"><article className="education-card"><span className="education-degree">MCA</span><div><h3>Master of Computer Applications</h3><p>(2024 to 2026), CGPA: 8.2</p></div><span className="education-spark" aria-hidden="true">✳</span></article><article className="education-card"><span className="education-degree">BCA</span><div><h3>Bachelor of Computer Applications</h3><p>(2021 to 2024), CGPA: 7.8</p></div><span className="education-spark" aria-hidden="true">✳</span></article></div></section>
        <section id="achievements" className="section achievement-section"><div className="container"><div className="section-heading"><div><p className="eyebrow">MILESTONES</p><h2>Achievements</h2></div><p className="section-aside">Learning, collaborating and bringing ideas to life with the community.</p></div><div className="achievement-grid">{achievements.map((achievement, index) => <article className="achievement-card" key={achievement}><span className="achievement-icon" aria-hidden="true">{index === 0 ? '✳' : '✦'}</span><p>{achievement}</p></article>)}</div></div></section>
        <section id="projects" className="section projects-section"><div className="container"><div className="section-heading"><div><p className="eyebrow">THINGS I’VE MADE</p><h2>Projects</h2></div><p className="section-aside">A selection of projects where I put ideas into practice and learned by building.</p></div><div className="projects-grid">{allProjects.map(project => <article className="project-card" key={project.title}><div className="project-card-top"><span className="project-type">SELECTED WORK</span><span className="project-arrow">↗</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-tags">{project.tech.map(technology => <span className="tech-tag" key={technology}>{technology}</span>)}</div>{'url' in project && <a className="text-link" href={project.url} target="_blank" rel="noreferrer">View repository <span>↗</span></a>}</article>)}</div></div></section>
        <section id="publications" className="section container"><div className="section-heading"><div><p className="eyebrow">RESEARCH & IDEAS</p><h2>Research</h2></div><p className="section-aside">Exploring the questions behind technology and its impact on people.</p></div><div className="publication-list">{publications.map(paper => <article className="publication-card" key={paper.title}><div><p className="card-index">{paper.venue} · {paper.date}</p><h3>{paper.title}</h3><p>{paper.description}</p></div><a className="publication-link" href={paper.url} target="_blank" rel="noreferrer" aria-label={`${paper.linkLabel}: ${paper.title}`}>↗</a></article>)}</div></section>
        <section id="internship" className="section experience-section"><div className="container"><div className="section-heading"><div><p className="eyebrow">PROFESSIONAL EXPERIENCE</p><h2>Internship</h2></div></div><article className="experience-card"><div className="experience-date"><span>INTERNSHIP</span><strong>2026</strong></div><div className="experience-content"><p className="card-index">{internship.organization} · {internship.dates}</p><h3>{internship.title}</h3><p>{internship.description}</p><div className="project-tags">{internship.tech.map(technology => <span className="tech-tag" key={technology}>{technology}</span>)}</div></div></article></div></section>
        <section id="contact" className="contact-section container"><div className="contact-card"><div><p className="eyebrow">YOUR NEXT TEAMMATE?</p><h2>Let’s make<br /><span>good things happen.</span></h2><p>Looking for a motivated junior developer? I’d love to hear what your team is building.</p></div><div className="contact-actions"><a className="button button-light" href="mailto:reethushivkumarth@gmail.com">Say hello <span>↗</span></a><a className="contact-social" href="https://github.com/reethu-s123" target="_blank" rel="noreferrer">Find me on GitHub ↗</a></div><span className="contact-spark" aria-hidden="true">✳</span></div></section>
      </main>
      <footer className="footer"><div className="container footer-inner"><a className="footer-brand" href="#home">Reethu S. <span>✳</span></a><span>Built with curiosity & a lot of Python.</span><span>© 2026 Reethu S</span></div></footer>
    </Layout>
  )
}
