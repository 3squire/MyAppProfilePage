import { useState } from 'react'
import './App.css'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [showTip, setShowTip] = useState(false)
  const [showContactPage, setShowContactPage] = useState(false)

  return (
    <div className={`app-shell${darkMode ? ' dark' : ''}`}>
      <header className="topbar">
        <div className="brand-block">
          <div className="brand-mark">LM</div>
          <div>
            <h2 className="brand-name">Lloyd Mokoena</h2>
            <p className="brand-role">Web Application Developer • Application Security Engineer</p>
          </div>
        </div>

        <div className="topbar-actions">
          <div className="hover-menu">
            <button
              type="button"
              className="nav-pill"
              onClick={() => setMenuOpen((value) => !value)}
              onBlur={() => setTimeout(() => setMenuOpen(false), 120)}
            >
              Quick links
            </button>
            {menuOpen && (
              <nav className="dropdown-menu" aria-label="Quick links">
                <p className="dropdown-placeholder">More links coming soon.</p>
              </nav>
            )}
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={() => setDarkMode((value) => !value)}
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </header>

      <main className="profile-layout">
        {showContactPage ? (
          <ContactPage onBack={() => setShowContactPage(false)} />
        ) : (
          <>
        <section className="hero-card">
          <div
            className="avatar-column"
            onMouseEnter={() => setShowTip(true)}
            onMouseLeave={() => setShowTip(false)}
          >
            <div className="avatar">LM</div>
            <div className="tooltip" role="status" style={{ visibility: showTip ? 'visible' : 'hidden' }}>
              Application security and data protection services.
            </div>
          </div>

          <div className="hero-copy">
            <p className="eyebrow">Observant Technicalist</p>
            <h1>Ensuring your applications are secure and performant.</h1>
            <p className="summary">
              I help organizations build robust, scalable web applications that meet both technical and business requirements.
            </p>
            <div className="pill-row">
              <span className="pill">Troubleshooting</span>
              <span className="pill">Technical Support</span>
              <span className="pill">Product Testing</span>
            </div>
          </div>
        </section>

        <section className="info-grid">
          <article className="panel" id="about">
            <h2>About me</h2>
            <ul className="info-list">
              <li>Focused on turning complex ideas into calm user friendly experiences.</li>
              <li>Enjoys building thoughtful interfaces with strong visual appeal and usability.</li>
              <li>Likes debugging and solving complex technical problems.</li>
            </ul>
          </article>

          <article className="panel" id="focus">
            <h2>Current focus</h2>
            <div className="highlights">
              <div className="highlight-card">
                <strong>Static Application Security Testing</strong>
                <span>Scans your code for security vulnerabilities.</span>
              </div>
              <div className="highlight-card">
                <strong>Software Composition Analysis</strong>
                <span>Scans all 3rd-party libraries for known vulnerabilities.</span>
              </div>
            </div>
          </article>
        </section>

        <section className="panel contact-section" id="contact">
          <div className="contact-block">
            <div>
              <h2>Contact me</h2>
              <a href="mailto:lloyd@dugsonconsulting.co.za" className="summary">
                email: lloyd@dugsonconsulting.co.za
              </a>
              <br />
              <a href="tel:+27736359363" className="summary">
                phone: +27 73 635 9363
              </a>
            </div>
            <div>
              <h2>Connect with me</h2>
              <div className="contact-links">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                  <span>Facebook</span>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  <span>Instagram</span>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                  <span>Twitter/X</span>
                </a>
              </div>
            </div>
          </div>
        </section>
          </>
        )}
      </main>
    </div>
  )
}

export default App
