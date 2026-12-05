import React from 'react'
import { bio } from '../data/content'

const serviceNowTools = [
  'Incident Management',
  'Flow Designer',
  'ACLs',
  'App Engine Studio',
  'Tables & Forms',
]

const toolkits = [
  {
    title: 'Programming',
    items: 'Python, Java, C, JavaScript, TypeScript, SQL, Object-Oriented Programming, Data Structures and Algorithms (Fundamentals)',
  },
  {
    title: 'Backend and Web',
    items: 'Django, Flask, REST APIs, Celery, Redis, Django Channels, WebSockets, React.js, HTML, CSS',
  },
  { title: 'Databases', items: 'PostgreSQL, MySQL, SQL' },
  {
    title: 'Machine Learning and Data',
    items: 'Machine Learning, Deep Learning, Federated Learning, NLP, Scikit-learn, PyTorch, OpenCV, NumPy, Pandas, Apache Spark (PySpark)',
  },
  {
    title: 'Testing, Debugging and Release',
    items: 'Bug Fixing, Debugging, Model Evaluation and Validation, Docker, Docker Compose, Nginx, Vercel Deployment, Technical Documentation',
  },
  { title: 'Tools', items: 'Git, GitHub, ServiceNow (ITSM, Incident Management), VS Code, PyCharm, Jupyter' },
]

const achievements = [
  'Participated in Google Cloud Agentic AI Day, powered by Hack2Skill, exploring Agentic AI concepts and contributing ideas for real-world problem-solving.',
  'Participated in the Agamya Cyber Tech Hackathon, demonstrating problem-solving, teamwork, and technical skills in a competitive environment.',
]

export default function Resume() {
  return (
    <section className="resume-section container" id="resume" aria-labelledby="resume-title">
      <div className="resume-toolbar">
        <div>
          <p className="eyebrow">A PRINT-READY, ONE-PAGE SUMMARY</p>
          <h2>Resume</h2>
        </div>
        <button className="button button-primary resume-print" type="button" onClick={() => window.print()}>
          Print / Save as PDF <span aria-hidden="true">↗</span>
        </button>
      </div>

      <article className="resume-document">
        <header className="resume-header">
          <div>
            <h1 id="resume-title">Reethu S.</h1>
            <p className="resume-role">Junior Python Developer</p>
          </div>
          <div className="resume-contact">
            <a href="mailto:reethushivkumarth@gmail.com">reethushivkumarth@gmail.com</a>
            <a href="https://github.com/reethu-s123" target="_blank" rel="noreferrer">github.com/reethu-s123</a>
          </div>
        </header>

        <section className="resume-block resume-about">
          <h2>About Me</h2>
          <p>{bio.summary}</p>
        </section>

        <section className="resume-block">
          <h2>Tools I Work With</h2>
          <ul className="resume-tool-list">
            {serviceNowTools.map(tool => <li key={tool}>{tool}</li>)}
          </ul>
        </section>

        <section className="resume-block">
          <h2>Toolkits and Languages</h2>
          <div className="resume-skill-grid">
            {toolkits.map(group => (
              <div className="resume-skill" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.items}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-block">
          <h2>Education</h2>
          <div className="resume-education">
            <p><strong>MCA</strong> <span>(2024 to 2026), CGPA: 8.2</span></p>
            <p><strong>BCA</strong> <span>(2021 to 2024), CGPA: 7.8</span></p>
          </div>
        </section>

        <section className="resume-block resume-achievements">
          <h2>Achievements</h2>
          <ul>{achievements.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
      </article>
    </section>
  )
}
