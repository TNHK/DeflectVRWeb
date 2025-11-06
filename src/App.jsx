import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20 - 10,
        y: (e.clientY / window.innerHeight) * 20 - 10,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setIsSubmitted(true)
      setTimeout(() => {
        setIsSubmitted(false)
        setEmail('')
      }, 3000)
    }
  }

  return (
    <div className="app">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div
            className="orb orb-1"
            style={{
              transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
            }}
          />
          <div
            className="orb orb-2"
            style={{
              transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)`
            }}
          />
          <div
            className="orb orb-3"
            style={{
              transform: `translate(${mousePosition.y}px, ${mousePosition.x}px)`
            }}
          />
        </div>

        <div className="hero-content">
          <div className="badge">Coming Soon to Standalone VR</div>
          <h1 className="title">
            DEFLECT<span className="vr-text">VR</span>
          </h1>
          <p className="tagline">
            Time slows. Bullets fly. Your reflexes are everything.
          </p>
          <p className="subtitle">
            Master the art of deflection in the most immersive VR combat experience ever created.
          </p>

          <div className="cta-section">
            <form onSubmit={handleSubmit} className="email-form">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="email-input"
                required
              />
              <button type="submit" className="cta-button">
                {isSubmitted ? '✓ Joined!' : 'Get Early Access'}
              </button>
            </form>
            <p className="form-note">Join the waitlist for exclusive beta access</p>
          </div>

          <div className="social-links">
            <a href="#" className="social-link">Discord</a>
            <a href="#" className="social-link">Twitter</a>
            <a href="#" className="social-link">YouTube</a>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-arrow">↓</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2 className="section-title">Enter the Matrix</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Bullet Time Combat</h3>
            <p>
              Slow down time as projectiles hurtle toward you. Every second counts
              when you're caught in a storm of deadly precision.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Physics-Based Deflection</h3>
            <p>
              Use your hands, weapons, or the environment to redirect incoming fire.
              Master angles, timing, and momentum for the perfect ricochet.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌌</div>
            <h3>Immersive Worlds</h3>
            <p>
              Battle through cyberpunk cities, ancient temples, and impossible
              dimensions. Each arena challenges your skills in unique ways.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <h3>Endless Mastery</h3>
            <p>
              Compete on global leaderboards, unlock new abilities, and perfect
              your technique. Easy to learn, impossible to master.
            </p>
          </div>
        </div>
      </section>

      {/* Gameplay Section */}
      <section className="gameplay">
        <div className="gameplay-content">
          <div className="gameplay-text">
            <h2>You Are The Weapon</h2>
            <p>
              Forget controllers. Forget buttons. In DeflectVR, <strong>your body</strong> is
              the interface. Catch projectiles mid-air, redirect energy blasts with a flick
              of your wrist, and chain deflections into devastating counter-attacks.
            </p>
            <p>
              Built from the ground up for standalone VR headsets, DeflectVR delivers
              buttery-smooth performance without compromise. No PC required. Just you,
              your reflexes, and pure adrenaline.
            </p>
            <div className="gameplay-stats">
              <div className="stat">
                <div className="stat-number">60fps+</div>
                <div className="stat-label">Silky Smooth</div>
              </div>
              <div className="stat">
                <div className="stat-number">∞</div>
                <div className="stat-label">Replayability</div>
              </div>
              <div className="stat">
                <div className="stat-number">100%</div>
                <div className="stat-label">Pure VR</div>
              </div>
            </div>
          </div>
          <div className="gameplay-visual">
            <div className="vr-mockup">
              <div className="mockup-screen">
                <div className="projectile p1"></div>
                <div className="projectile p2"></div>
                <div className="projectile p3"></div>
                <div className="hand-indicator">👋</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <h2>Ready to Deflect Reality?</h2>
        <p>Be among the first to experience the future of VR combat.</p>
        <form onSubmit={handleSubmit} className="email-form-footer">
          <input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="email-input"
            required
          />
          <button type="submit" className="cta-button-footer">
            {isSubmitted ? '✓ You\'re In!' : 'Join the Movement'}
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">DEFLECT<span className="vr-text">VR</span></div>
          <div className="footer-links">
            <a href="#">Press Kit</a>
            <a href="#">Privacy</a>
            <a href="#">Contact</a>
          </div>
          <p className="copyright">© 2025 DeflectVR. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
