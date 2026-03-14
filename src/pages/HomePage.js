import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const stats = [
  { value: '8.18', label: 'CGPA', icon: '🎓' },
  { value: '2+', label: 'Projects', icon: '🚀' },
  { value: '1+', label: 'Internship', icon: '💼' },
  { value: '4', label: 'Awards', icon: '🏆' },
];

function AnimatedStat({ value, label, icon }) {
  return (
    <div className="stat-card" id={`stat-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function HomePage() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.color = Math.random() > 0.5 ? '124,58,237' : '6,182,212';
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < 80; i++) {
      particles.push(new Particle());
    }

    function connect() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(124,58,237,${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      connect();
      animationId = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="home-page page-wrapper">
      <canvas className="particles-canvas" ref={canvasRef} />

      {/* Floating blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge" id="hero-badge">
              <span className="badge-dot" />
              <span>Available for opportunities</span>
            </div>

            <h1 className="hero-title" id="hero-title">
              <span className="hero-greeting">Hi, I'm</span>
              <span className="hero-name">
                <span className="name-part name-shyam">Shyam</span>
                <span className="name-part name-rs"> R S</span>
              </span>
              <span className="hero-roles">
                <span className="role-item">Developer</span>
                <span className="role-divider">·</span>
                <span className="role-item">Data Analyst</span>
                <span className="role-divider">·</span>
                <span className="role-item">Problem Solver</span>
              </span>
            </h1>

            <p className="hero-description" id="hero-description">
              B.E. Computer Science student at Meenakshi Sundararajan Engineering College, Chennai.
              Passionate about building impactful web applications and data-driven solutions
              using modern technologies.
            </p>

            <div className="hero-tech-stack">
              {['React', 'Python', 'Node.js', 'MongoDB', 'MySQL'].map(tech => (
                <span key={tech} className="tech-pill">{tech}</span>
              ))}
            </div>

            <div className="hero-actions" id="hero-actions">
              <Link to="/projects" className="btn-primary" id="btn-view-projects">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                View Projects
              </Link>
              <Link to="/contact" className="btn-outline" id="btn-get-in-touch">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Get in Touch
              </Link>
              <a
                href="https://github.com/shyam-dot"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                id="btn-github"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
            </div>

            <div className="hero-social" id="hero-social">
              <a href="mailto:shyamshyamshyam13@gmail.com" className="social-link" title="Email" id="social-email">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/shyam013/" target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn" id="social-linkedin">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a href="https://github.com/shyam-dot" target="_blank" rel="noopener noreferrer" className="social-link" title="GitHub" id="social-github">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a href="tel:+918825557169" className="social-link" title="Phone" id="social-phone">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="terminal-card">
              <div className="terminal-header">
                <div className="terminal-buttons">
                  <span className="term-btn term-close"></span>
                  <span className="term-btn term-minimize"></span>
                  <span className="term-btn term-maximize"></span>
                </div>
                <div className="terminal-title">~/shyam/portfolio</div>
              </div>
              <div className="terminal-body" id="hero-code-snippet">
                <div className="term-line">
                  <span className="term-prompt">$</span> <span className="term-cmd">whoami</span>
                </div>
                <div className="term-output glow-text">Shyam R S</div>
                <div className="term-divider"></div>
                <div className="term-line">
                  <span className="term-prompt">$</span> <span className="term-cmd">cat skills.json</span>
                </div>
                <div className="term-output json-output">
                  {`{`}
                  <br />  <span className="json-key">"role"</span>: <span className="json-str">"Full Stack Developer"</span>,
                  <br />  <span className="json-key">"skills"</span>: [<span className="json-str">"React"</span>, <span className="json-str">"Node.js"</span>, <span className="json-str">"Python"</span>, <span className="json-str">"MongoDB"</span>],
                  <br />  <span className="json-key">"learning"</span>: <span className="json-bool">true</span>
                  <br />{`}`}
                </div>
                <div className="term-divider"></div>
                <div className="term-line">
                  <span className="term-prompt">$</span> <span className="term-cursor"></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-indicator" id="scroll-indicator">
          <div className="scroll-mouse">
            <div className="scroll-wheel" />
          </div>
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s) => (
              <AnimatedStat key={s.label} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* Quick Preview */}
      <section className="preview-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Quick Overview</span>
            <h2 className="section-title">What I Do</h2>
            <p className="section-subtitle">Combining creativity with technical expertise to build impactful solutions</p>
          </div>
          <div className="preview-grid">
            <div className="preview-card" id="preview-web">
              <div className="preview-icon">
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                </svg>
              </div>
              <h3>Full-Stack Development</h3>
              <p>Building end-to-end web applications with React, Node.js, and modern databases like MongoDB and MySQL.</p>
              <Link to="/projects" className="preview-link">See Projects →</Link>
            </div>
            <div className="preview-card" id="preview-data">
              <div className="preview-icon preview-icon-cyan">
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                </svg>
              </div>
              <h3>Data Analysis</h3>
              <p>Performing EDA, fraud detection, and ML model development using Python, scikit-learn and visualization tools.</p>
              <Link to="/experience" className="preview-link preview-link-cyan">See Experience →</Link>
            </div>
            <div className="preview-card" id="preview-research">
              <div className="preview-icon preview-icon-amber">
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3>Research & Innovation</h3>
              <p>Working on the Optimal Meeting Point Recommendation System — an ongoing research project using GIS and optimization algorithms.</p>
              <Link to="/about" className="preview-link preview-link-amber">Learn More →</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
