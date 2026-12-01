import React from 'react'
import Layout from './components/Layout'
import ThreeScene from './components/ThreeScene'
import { bio } from './data/content'
import { allProjects, internship, publications } from './data/portfolioExtras'

export default function App() {
  return (
    <Layout>
      <header id="home" className="hero">
        <div className="hero-content container">
          <div className="hero-text">
            <div className="hero-tag">[ WELCOME TO THE FUTURE ]</div>
            <h1 className="hero-title"><span className="title-word">REETHU</span> <span className="title-word neon-cyan">S</span></h1>
            <h2 className="hero-subtitle">SERVICENOW DEVELOPER & AI ARCHITECT</h2>
            <p className="hero-description">{bio.summary}</p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-neon-primary">EXPLORE WORK</a>
              <a href="#contact" className="btn btn-neon-secondary">GET IN TOUCH</a>
            </div>
            <div className="hero-social">
              <a className="social-link neon-link" href="https://github.com/reethu-s123" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
          <div className="hero-visual"><ThreeScene /></div>
        </div>
      </header>

      <main>
        <section id="about" className="about container">
          <div className="section-header"><h2 className="section-title">[ ABOUT ME ]</h2><div className="glitch-line" /></div>
          <div className="about-grid">
            <div className="about-card neon-border-cyan"><h3>Professional Summary</h3><p>{bio.summary}</p></div>
            <div className="about-card neon-border-magenta"><h3>Core Skills</h3><ul>{bio.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></div>
            <div className="about-card neon-border-green"><h3>Education</h3><p>{bio.education}</p></div>
          </div>
        </section>

        <section id="projects" className="projects container">
          <div className="section-header"><h2 className="section-title">[ PROJECTS & INNOVATIONS ]</h2><div className="glitch-line" /></div>
          <div className="projects-grid">
            {allProjects.map(project => (
              <article className="project-card neon-border-cyan" key={project.title}>
                <div className="project-header"><h3>{project.title}</h3></div>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">{project.tech.map(technology => <span className="tech-tag neon-cyan" key={technology}>{technology}</span>)}</div>
                {'url' in project && <a className="portfolio-link" href={project.url} target="_blank" rel="noreferrer">View repository ↗</a>}
              </article>
            ))}
          </div>
        </section>

        <section id="publications" className="portfolio-section container">
          <div className="section-header"><h2 className="section-title">[ PUBLICATIONS ]</h2><div className="glitch-line" /></div>
          <div className="portfolio-card-grid">
            {publications.map(paper => (
              <article className="portfolio-card neon-border-magenta" key={paper.title}>
                <p className="portfolio-meta">{paper.venue} · {paper.date}</p>
                <h3>{paper.title}</h3>
                <p>{paper.description}</p>
                <a className="portfolio-link" href={paper.url} target="_blank" rel="noreferrer">{paper.linkLabel} ↗</a>
              </article>
            ))}
          </div>
        </section>

        <section id="internship" className="portfolio-section container">
          <div className="section-header"><h2 className="section-title">[ INTERNSHIP ]</h2><div className="glitch-line" /></div>
          <article className="portfolio-card neon-border-green">
            <p className="portfolio-meta">{internship.organization} · {internship.dates}</p>
            <h3>{internship.title}</h3>
            <p>{internship.description}</p>
            <div className="project-tech">{internship.tech.map(technology => <span className="tech-tag neon-cyan" key={technology}>{technology}</span>)}</div>
          </article>
        </section>

        <section id="contact" className="contact container">
          <div className="section-header"><h2 className="section-title">[ INITIATE CONTACT ]</h2><div className="glitch-line" /></div>
          <div className="contact-grid">
            <div className="contact-card neon-border-cyan"><h3>EMAIL</h3><p>reethushivkumarth@gmail.com</p><a href="mailto:reethushivkumarth@gmail.com" className="contact-btn neon-cyan">SEND MESSAGE</a></div>
            <div className="contact-card neon-border-magenta"><h3>RESUME</h3><p>Download My CV</p><a href="#" download className="contact-btn neon-magenta">DOWNLOAD CV</a></div>
          </div>
        </section>
      </main>

      <footer className="footer"><div className="container"><p className="footer-text">© 2026 REETHU.DEV | CRAFTED WITH CODE & INNOVATION</p></div></footer>
    </Layout>
  )
}
