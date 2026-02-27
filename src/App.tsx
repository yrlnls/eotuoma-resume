import './App.css'

function App() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="logo">
          <span className="logo-icon"></span>
          <span>EDWIN OTUOMA</span>
        </div>
        <nav className="site-nav">
          <a href="#about" aria-current="page">
            About
          </a>
          <a href="#expertise">Expertise</a>
          <a href="#works">Works</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="about" className="section hero">
          <div className="hero-text">
            <p className="eyebrow">Welcome to my world</p>
            <h1>
              Storyteller,
              <span className="accent">Educator,</span>
              Creative Director
            </h1>
            <p className="lead">
              A multifaceted creative professional bringing stories to life through
              literature, language, music, and dramatic arts. Crafting meaningful
              experiences that educate, inspire, and entertain.
            </p>
            <button className="primary-btn">Get In Touch</button>
          </div>
          <div className="hero-card">
            <div className="hero-icon">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <path
                  d="M32 10l4.8 11.6L48 24l-8.9 7.4L41.2 44 32 37.7 22.8 44l2.1-12.6L16 24l11.2-2.4L32 10z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <circle cx="50" cy="18" r="3" fill="currentColor" />
                <circle cx="16" cy="46" r="2.5" fill="currentColor" />
                <circle cx="52" cy="42" r="2" fill="currentColor" />
              </svg>
            </div>
          </div>
        </section>

        <section id="expertise" className="section">
          <div className="section-header">
            <p className="eyebrow center">Master of many crafts</p>
            <h2>Areas of Expertise</h2>
            <span className="section-rule" />
          </div>
          <div className="card-grid">
            <article className="info-card">
              <div className="icon">
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <path
                    d="M6 10h15a5 5 0 0 1 5 5v19H11a5 5 0 0 0-5 5V10z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M42 10H27a5 5 0 0 0-5 5v19h15a5 5 0 0 1 5 5V10z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>
              <h3>Author &amp; Writer</h3>
              <p>Crafting compelling narratives through the written word.</p>
            </article>
            <article className="info-card">
              <div className="icon">
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <path
                    d="M12 10h24M24 10v28M16 16l-6 6M32 16l6 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="16" cy="34" r="4" stroke="currentColor" strokeWidth="2.5" fill="none" />
                </svg>
              </div>
              <h3>Swahili Teacher</h3>
              <p>Teaching language and East African cultural heritage.</p>
            </article>
            <article className="info-card">
              <div className="icon">
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <path
                    d="M18 34V14l20-4v20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="14" cy="34" r="4" stroke="currentColor" strokeWidth="2.5" fill="none" />
                  <circle cx="34" cy="30" r="4" stroke="currentColor" strokeWidth="2.5" fill="none" />
                </svg>
              </div>
              <h3>Elocution &amp; Music Trainer</h3>
              <p>Developing eloquence and musical expression.</p>
            </article>
            <article className="info-card">
              <div className="icon">
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <path
                    d="M12 16c4-4 10-4 14 0M22 16c4-4 10-4 14 0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M10 22c2 8 10 14 18 14s16-6 18-14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3>Drama Director</h3>
              <p>Bringing scripts to life on stage with vision.</p>
            </article>
            <article className="info-card">
              <div className="icon">
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <circle cx="24" cy="20" r="10" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  <path
                    d="M18 32l-4 10h20l-4-10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3>Drama Adjudicator</h3>
              <p>Evaluating performances with expertise and fairness.</p>
            </article>
            <article className="info-card">
              <div className="icon">
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <rect
                    x="10"
                    y="10"
                    width="28"
                    height="28"
                    rx="4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M16 20h16M16 26h10"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3>Script Writer</h3>
              <p>Writing original plays that captivate audiences.</p>
            </article>
          </div>
        </section>

        <section id="works" className="section">
          <div className="section-header">
            <p className="eyebrow center">Creative portfolio</p>
            <h2>Portfolio &amp; Works</h2>
            <span className="section-rule" />
          </div>
          <div className="card-grid works-grid">
            <article className="info-card wide">
              <p className="tag">Literary works</p>
              <h3>Published Books</h3>
              <p>Fiction and non-fiction spanning culture and identity.</p>
            </article>
            <article className="info-card wide">
              <p className="tag">Educational</p>
              <h3>Swahili Curriculum</h3>
              <p>Engaging teaching materials and resources.</p>
            </article>
            <article className="info-card wide">
              <p className="tag">Theater</p>
              <h3>Stage Productions</h3>
              <p>Award-winning theatrical performances.</p>
            </article>
            <article className="info-card wide">
              <p className="tag">Scripts</p>
              <h3>Dramatic Works</h3>
              <p>Original plays exploring complex themes.</p>
            </article>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="contact-card">
            <h2>Let's Collaborate</h2>
            <p>
              Whether you need an educator, director, or creative consultant, let's
              bring your vision to life.
            </p>
            <div className="contact-grid">
              <div className="contact-item">
                <div className="icon">
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <rect
                      x="8"
                      y="12"
                      width="32"
                      height="24"
                      rx="4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M10 16l14 10 14-10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span>Email</span>
                <strong>contact@example.com</strong>
              </div>
              <div className="contact-item">
                <div className="icon">
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <path
                      d="M16 10l6 2-2 6 8 8 6-2 2 6c-5 5-15 2-22-5S11 15 16 10z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span>Phone</span>
                <strong>+254 XXX XXX XXX</strong>
              </div>
              <div className="contact-item">
                <div className="icon">
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <path
                      d="M24 6c7 0 12 5 12 12 0 10-12 24-12 24S12 28 12 18c0-7 5-12 12-12z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                    <circle cx="24" cy="18" r="4" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  </svg>
                </div>
                <span>Location</span>
                <strong>East Africa</strong>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
