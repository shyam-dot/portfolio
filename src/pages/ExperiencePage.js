import React from 'react';
import './ExperiencePage.css';

const experience = [
  {
    id: 'oneyes-intern',
    company: 'ONEYES INFOTECH SOLUTIONS PVT. LTD.',
    role: 'Data Analyst Intern',
    period: '16 December 2025 – 31 January 2026',
    location: 'Chennai, India',
    type: 'Internship',
    color: 'purple',
    icon: '💼',
    highlights: [
      'Performed credit card fraud detection analysis using Python',
      'Conducted data cleaning, EDA, feature analysis, and visualization',
      'Worked with structured datasets following data science workflow',
    ],
    skills: ['Python', 'Pandas', 'EDA', 'Data Visualization', 'Machine Learning'],
  },
];

const research = [
  {
    id: 'optimal-meeting',
    title: 'Optimal Meeting Point Recommendation System',
    status: 'Ongoing Research Project',
    statusColor: 'amber',
    description: 'Developing a web-based system to recommend optimal meeting points for multiple users.',
    highlights: [
      'Uses geographic data processing and travel optimization for fair location selection',
      'Integrates venue recommendations like cafes and public meeting spaces',
      'Built using React, Node.js, MongoDB, and Leaflet maps',
    ],
    published: 'Not yet published',
    github: 'https://github.com/shyam-dot/smartmeetpoint',
    demo: 'https://smartmeetpoint.netlify.app',
  },
];

const awards = [
  { year: '2026', prize: 'Second Prize', event: 'Paper Presentation', competition: 'TRIDENT\'2K26', icon: '🥈' },
  { year: '2026', prize: 'First Prize', event: 'Technical Quiz', competition: 'TRIDENT\'2K26', icon: '🥇' },
  { year: '2026', prize: 'Participant', event: 'VEXORA National Level Hackathon', competition: 'VEXORA 2026', icon: '🏆' },
  { year: '2025', prize: 'Appreciation', event: 'V-Medithon 2025', competition: 'V-Medithon', icon: '🎖️' },
];

const publications = [
  {
    title: 'Optimal Meeting Point Recommendation System',
    status: 'Ongoing research work — not yet published',
    type: 'Research Paper',
  },
];

function ExperiencePage() {
  return (
    <div className="experience-page page-wrapper">
      <div className="exp-bg-blob exp-blob-1" />
      <div className="exp-bg-blob exp-blob-2" />

      <div className="container">
        <div className="page-header">
          <span className="section-tag">My Journey</span>
          <h1 className="section-title">Experience & Achievements</h1>
          <p className="section-subtitle">
            Professional growth, research, awards, and milestones
          </p>
        </div>

        {/* Work Experience */}
        <section className="exp-section" id="work-experience">
          <div className="exp-section-header">
            <div className="exp-section-icon exp-icon-purple">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
              </svg>
            </div>
            <h2 className="exp-section-title">Work Experience</h2>
          </div>

          <div className="timeline">
            {experience.map((exp) => (
              <div key={exp.id} className="timeline-item" id={`exp-${exp.id}`}>
                <div className="timeline-connector">
                  <div className="timeline-dot" />
                  <div className="timeline-line" />
                </div>
                <div className="timeline-card">
                  <div className="timeline-card-top">
                    <div className="exp-company-info">
                      <div className="exp-icon-wrap">{exp.icon}</div>
                      <div>
                        <h3 className="exp-company">{exp.company}</h3>
                        <p className="exp-role">{exp.role}</p>
                      </div>
                    </div>
                    <div className="exp-meta">
                      <span className="exp-type-badge">{exp.type}</span>
                      <span className="exp-period">{exp.period}</span>
                      <span className="exp-location">
                        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                        {exp.location}
                      </span>
                    </div>
                  </div>
                  <ul className="exp-highlights">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>
                        <span className="exp-bullet" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="exp-skills">
                    {exp.skills.map(skill => (
                      <span key={skill} className="tag tag-purple">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Research */}
        <section className="exp-section" id="research-section">
          <div className="exp-section-header">
            <div className="exp-section-icon exp-icon-cyan">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1 1 .03 2.798-1.415 2.57A24.585 24.585 0 0112 18.75a24.585 24.585 0 01-7.787-1.978c-1.446.228-2.415-1.57-1.415-2.57L5 14.5" />
              </svg>
            </div>
            <h2 className="exp-section-title">Research</h2>
          </div>

          {research.map((r) => (
            <div key={r.id} className="research-card" id={`research-${r.id}`}>
              <div className="research-card-header">
                <div>
                  <h3 className="research-title">{r.title}</h3>
                  <span className={`research-status status-${r.statusColor}`}>{r.status}</span>
                </div>
                <span className="research-published">{r.published}</span>
              </div>
              <p className="research-desc">{r.description}</p>
              <ul className="research-highlights">
                {r.highlights.map((h, i) => (
                  <li key={i}>
                    <span className="research-bullet" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="research-actions">
                {r.github && (
                  <a href={r.github} target="_blank" rel="noopener noreferrer" className="research-btn" id="btn-research-github">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                    GitHub
                  </a>
                )}
                {r.demo && (
                  <a href={r.demo} target="_blank" rel="noopener noreferrer" className="research-btn research-btn-demo" id="btn-research-demo">
                    <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </section>

        {/* Awards */}
        <section className="exp-section" id="awards-section">
          <div className="exp-section-header">
            <div className="exp-section-icon exp-icon-amber">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0" />
              </svg>
            </div>
            <h2 className="exp-section-title">Awards & Recognition</h2>
          </div>

          <div className="awards-grid">
            {awards.map((award, i) => (
              <div key={i} className="award-card" id={`award-${i}`}>
                <div className="award-icon">{award.icon}</div>
                <div className="award-body">
                  <div className="award-header">
                    <span className={`award-prize prize-${i === 0 ? 'silver' : i === 1 ? 'gold' : 'default'}`}>
                      {award.prize}
                    </span>
                    <span className="award-year">{award.year}</span>
                  </div>
                  <p className="award-event">{award.event}</p>
                  <p className="award-competition">{award.competition}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Publications */}
        <section className="exp-section" id="publications-section">
          <div className="exp-section-header">
            <div className="exp-section-icon exp-icon-green">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
            </div>
            <h2 className="exp-section-title">Publications</h2>
          </div>

          <div className="publication-cards">
            {publications.map((pub, i) => (
              <div key={i} className="publication-card" id={`pub-${i}`}>
                <div className="pub-type-badge">{pub.type}</div>
                <h3 className="pub-title">{pub.title}</h3>
                <p className="pub-status">{pub.status}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default ExperiencePage;
