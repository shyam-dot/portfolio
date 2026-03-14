import React, { useState } from 'react';
import './AboutPage.css';

const skills = {
  Programming: ['Python', 'Java', 'C'],
  Web: ['React', 'Node.js', 'HTML', 'CSS', 'JavaScript'],
  Database: ['MySQL', 'MongoDB'],
  Tools: ['Git', 'GitHub', 'Claude AI', 'Cursor AI', 'Antigravity AI', 'Lovable AI'],
};

const interests = [
  'Interest in Technology',
  'Hackathon Participation',
  'Problem Solving',
  'Learning Linux',
  'Technical Competitions',
];

const education = [
  {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Meenakshi Sundararajan Engineering College',
    period: '2022 – 2026',
    grade: 'CGPA: 8.18',
    location: 'Chennai, India',
    icon: '🎓',
  },
];

const skillColors = {
  Programming: { bg: 'rgba(124,58,237,0.15)', border: 'rgba(124,58,237,0.3)', text: '#a78bfa' },
  Web: { bg: 'rgba(6,182,212,0.15)', border: 'rgba(6,182,212,0.3)', text: '#67e8f9' },
  Database: { bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.3)', text: '#fcd34d' },
  Tools: { bg: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.3)', text: '#6ee7b7' },
};

function AboutPage() {
  const [activeSkillCategory, setActiveSkillCategory] = useState('Programming');

  return (
    <div className="about-page page-wrapper">
      <div className="about-bg-blob blob-about-1" />
      <div className="about-bg-blob blob-about-2" />

      <div className="container">
        {/* Page Header */}
        <div className="page-header" id="about-header">
          <span className="section-tag">Who I Am</span>
          <h1 className="section-title">About Me</h1>
          <p className="section-subtitle">Passionate developer, problem-solver and continuous learner</p>
        </div>

        {/* Bio Section */}
        <div className="about-bio-grid">
          <div className="bio-left">
            <div className="bio-avatar" id="bio-avatar">
              <div className="bio-avatar-inner">
                <svg width="72" height="72" fill="none" viewBox="0 0 24 24" stroke="url(#avatarGrad)" strokeWidth="1.2">
                  <defs>
                    <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#7c3aed" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </div>
              <div className="bio-avatar-ring" />
              <div className="bio-avatar-status">
                <span className="status-dot" />
                <span>Open to Work</span>
              </div>
            </div>

            <div className="bio-contact-list">
              <div className="contact-item">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                <a href="mailto:shyamshyamshyam13@gmail.com">shyamshyamshyam13@gmail.com</a>
              </div>
              <div className="contact-item">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
                <a href="tel:+918825557169">+91 8825557169</a>
              </div>
              <div className="contact-item">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                <span>Chennai, Tamil Nadu</span>
              </div>
            </div>

            <div className="bio-links">
              <a href="https://github.com/shyam-dot" target="_blank" rel="noopener noreferrer" className="bio-link-btn" id="bio-github">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/shyam013/" target="_blank" rel="noopener noreferrer" className="bio-link-btn bio-link-linkedin" id="bio-linkedin">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                LinkedIn
              </a>
            </div>
          </div>

          <div className="bio-right">
            <h2 className="bio-heading">Hello! I'm <span className="gradient-text">Shyam R S</span></h2>
            <p className="bio-text">
              I'm a passionate Computer Science Engineering student at Meenakshi Sundararajan Engineering College, 
              Chennai, with a strong academic record (CGPA: 8.18). I love building full-stack web applications 
              and data-driven solutions that solve real-world problems.
            </p>
            <p className="bio-text">
              My technical journey has taken me through machine learning projects, MERN stack development, 
              and an internship experience at ONEYES INFOTECH where I worked as a Data Analyst Intern performing 
              credit card fraud detection and EDA.
            </p>
            <p className="bio-text">
              I'm currently working on an ongoing research project — the <strong style={{color: 'var(--accent-primary)'}}>Optimal Meeting Point Recommendation System</strong> — 
              which uses geographic data processing, travel optimization, and venue recommendation to help 
              multiple users find fair meeting locations.
            </p>

            <div className="bio-info-chips">
              <div className="info-chip">
                <span className="chip-icon">🎓</span>
                <span>B.E. CSE • 2026</span>
              </div>
              <div className="info-chip">
                <span className="chip-icon">📍</span>
                <span>Chennai, India</span>
              </div>
              <div className="info-chip">
                <span className="chip-icon">💡</span>
                <span>Full-Stack Dev</span>
              </div>
              <div className="info-chip">
                <span className="chip-icon">📊</span>
                <span>Data Analysis</span>
              </div>
            </div>
          </div>
        </div>

        {/* Education */}
        <section className="about-section" id="education-section">
          <div className="section-header">
            <span className="section-tag">Academic Background</span>
            <h2 className="section-title">Education</h2>
          </div>
          <div className="edu-cards">
            {education.map((edu, i) => (
              <div key={i} className="edu-card" id={`edu-card-${i}`}>
                <div className="edu-icon">{edu.icon}</div>
                <div className="edu-body">
                  <h3 className="edu-degree">{edu.degree}</h3>
                  <p className="edu-institution">{edu.institution}</p>
                  <div className="edu-meta">
                    <span className="edu-period">{edu.period}</span>
                    <span className="edu-grade tag tag-purple">{edu.grade}</span>
                    <span className="edu-location">{edu.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="about-section" id="skills-section">
          <div className="section-header">
            <span className="section-tag">Technical Expertise</span>
            <h2 className="section-title">Skills</h2>
          </div>
          <div className="skills-tabs">
            {Object.keys(skills).map(cat => (
              <button
                key={cat}
                className={`skill-tab ${activeSkillCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveSkillCategory(cat)}
                id={`skill-tab-${cat.toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="skills-content" id="skills-content">
            <div className="skills-pills">
              {skills[activeSkillCategory].map(skill => (
                <div
                  key={skill}
                  className="skill-pill"
                  style={{
                    background: skillColors[activeSkillCategory].bg,
                    border: `1px solid ${skillColors[activeSkillCategory].border}`,
                    color: skillColors[activeSkillCategory].text,
                  }}
                >
                  <span className="skill-dot" style={{ background: skillColors[activeSkillCategory].text }} />
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interests */}
        <section className="about-section" id="interests-section">
          <div className="section-header">
            <span className="section-tag">What Drives Me</span>
            <h2 className="section-title">Interests</h2>
          </div>
          <div className="interests-grid">
            {interests.map((interest, i) => (
              <div key={i} className="interest-card" id={`interest-${i}`}>
                <div className="interest-number">0{i + 1}</div>
                <p>{interest}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default AboutPage;
