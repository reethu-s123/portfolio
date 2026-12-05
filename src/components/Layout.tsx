import React, { useState } from 'react'

const navigation = [
  ['About', '#about'],
  ['Projects', '#projects'],
  ['Research', '#publications'],
  ['Experience', '#internship'],
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="site-shell">
      <nav className="navbar" aria-label="Main navigation">
        <div className="nav-container container">
          <a className="nav-logo" href="#home" aria-label="Reethu home"><span className="logo-icon">r.</span><span>REETHU S.</span></a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}><span /><span /></button>
          <div className={`nav-menu${menuOpen ? ' is-open' : ''}`}>
            {navigation.map(([label, href]) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <a href="/resume.html" target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>Resume ↗</a>
            <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk <span>↗</span></a>
          </div>
        </div>
      </nav>
      {children}
    </div>
  )
}
