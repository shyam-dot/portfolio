import React, { useState } from 'react';
import './ProjectsPage.css';

const projects = [
  {
    id: 'smart-recovery-network',
    title: 'SmartRecoveryNetwork',
    subtitle: 'Recovery & Support Platform',
    period: 'Ongoing',
    type: 'Full Stack',
    tags: ['React', 'Node.js', 'MongoDB'],
    tagStyle: 'purple',
    description: 'A comprehensive platform designed for recovery and rehabilitation support. Built with modern full-stack technologies to provide users with tools and resources for their recovery journey.',
    highlights: [
      'Full-stack web application with React frontend',
      'Node.js backend with REST API',
      'MongoDB for data persistence',
      'User authentication and profile management',
    ],
    github: 'https://github.com/shyam-dot/SmartRecoveryNetwork',
    demo: null,
    icon: '🩺',
    color: 'purple',
  },
  {
    id: 'smart-meet-point',
    title: 'SmartMeetPoint',
    subtitle: 'Optimal Meeting Point Recommendation System',
    period: 'Ongoing Research',
    type: 'Research Project',
    tags: ['React', 'Node.js', 'MongoDB', 'Leaflet'],
    tagStyle: 'cyan',
    description: 'A web-based system that recommends optimal meeting points for multiple users using geographic data processing and travel optimization for fair location selection. Integrates venue recommendations like cafés and public meeting spaces.',
    highlights: [
      'Developing a web-based system to recommend optimal meeting points',
      'Uses geographic data processing and travel optimization',
      'Integrates venue recommendations like cafes and public meeting spaces',
      'Built using React, Node.js, MongoDB, and Leaflet maps',
    ],
    github: 'https://github.com/shyam-dot/smartmeetpoint',
    demo: 'https://smartmeetpoint.netlify.app',
    icon: '📍',
    color: 'cyan',
  },
  {
    id: 'credit-card-fraud',
    title: 'Credit Card Fraud Detection',
    subtitle: 'Machine Learning Project',
    period: 'Dec 2025 – Jan 2026',
    type: 'ML Project',
    tags: ['Python', 'React', 'scikit-learn', 'Pandas'],
    tagStyle: 'amber',
    description: 'A machine learning system designed to detect fraudulent credit card transactions in real-time. Combines advanced data preprocessing with ML models and a React-based monitoring dashboard.',
    highlights: [
      'Built a machine learning system to detect fraudulent transactions',
      'Performed data preprocessing and analysis using Python',
      'Developed React frontend for real-time monitoring',
      'Applied EDA techniques for feature analysis',
    ],
    github: null,
    demo: null,
    icon: '💳',
    color: 'amber',
  },
];

const colorMap = {
  purple: {
    gradient: 'linear-gradient(135deg, rgba(124,58,237,0.2) 0%, rgba(124,58,237,0.05) 100%)',
    border: 'rgba(124,58,237,0.5)',
    accent: '#a78bfa',
    glow: 'rgba(124,58,237,0.2)',
    icon: 'rgba(124,58,237,0.15)',
    iconBorder: 'rgba(124,58,237,0.3)',
  },
  cyan: {
    gradient: 'linear-gradient(135deg, rgba(6,182,212,0.2) 0%, rgba(6,182,212,0.05) 100%)',
    border: 'rgba(6,182,212,0.5)',
    accent: '#67e8f9',
    glow: 'rgba(6,182,212,0.2)',
    icon: 'rgba(6,182,212,0.15)',
    iconBorder: 'rgba(6,182,212,0.3)',
  },
  amber: {
    gradient: 'linear-gradient(135deg, rgba(245,158,11,0.2) 0%, rgba(245,158,11,0.05) 100%)',
    border: 'rgba(245,158,11,0.5)',
    accent: '#fcd34d',
    glow: 'rgba(245,158,11,0.2)',
    icon: 'rgba(245,158,11,0.15)',
    iconBorder: 'rgba(245,158,11,0.3)',
  },
  green: {
    gradient: 'linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(16,185,129,0.05) 100%)',
    border: 'rgba(16,185,129,0.5)',
    accent: '#6ee7b7',
    glow: 'rgba(16,185,129,0.2)',
    icon: 'rgba(16,185,129,0.15)',
    iconBorder: 'rgba(16,185,129,0.3)',
  },
};

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  const colors = colorMap[project.color];

  return (
    <div
      className={`project-card ${hovered ? 'project-card-active' : ''}`}
      id={`project-${project.id}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={hovered ? {
        borderColor: colors.border,
        boxShadow: `0 20px 60px ${colors.glow}`,
        background: `${colors.gradient}, var(--bg-card)`,
      } : {}}
    >
      <div className="project-card-header">
        <div className="project-icon" style={{ background: colors.icon, border: `1px solid ${colors.iconBorder}`, color: colors.accent }}>
          <span className="project-emoji">{project.icon}</span>
        </div>
        <div className="project-badges">
          <span className={`project-type-badge badge-${project.color}`}>{project.type}</span>
          <span className="project-period">{project.period}</span>
        </div>
      </div>

      <div className="project-info">
        <h3 className="project-title" style={hovered ? { color: colors.accent } : {}}>{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.description}</p>
      </div>

      <div className="project-highlights">
        <p className="highlights-label">Key Features</p>
        <ul className="highlights-list">
          {project.highlights.map((h, i) => (
            <li key={i} style={{ '--accent': colors.accent }}>
              <span className="highlight-dot" style={{ background: colors.accent }} />
              {h}
            </li>
          ))}
        </ul>
      </div>

      <div className="project-tags">
        {project.tags.map(tag => (
          <span key={tag} className={`tag tag-${project.tagStyle}`}>{tag}</span>
        ))}
      </div>

      <div className="project-actions">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn project-btn-github"
            id={`btn-github-${project.id}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            View on GitHub
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn project-btn-demo"
            id={`btn-demo-${project.id}`}
            style={{ color: colors.accent, borderColor: colors.iconBorder, background: colors.icon }}
          >
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Live Demo
          </a>
        )}
        {!project.github && !project.demo && (
          <span className="project-btn project-btn-wip">Work in Progress 🚧</span>
        )}
      </div>
    </div>
  );
}

function ProjectsPage() {
  return (
    <div className="projects-page page-wrapper">
      <div className="projects-bg-blob blob-p1" />
      <div className="projects-bg-blob blob-p2" />

      <div className="container">
        <div className="page-header" id="projects-header">
          <span className="section-tag">My Work</span>
          <h1 className="section-title">Projects</h1>
          <p className="section-subtitle">
            From machine learning to full-stack applications — here's what I've built
          </p>
        </div>

        <div className="github-banner" id="github-banner">
          <div className="github-banner-left">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style={{flexShrink:0}}>
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            <div>
              <p className="github-banner-title">Check out all my work on GitHub</p>
              <p className="github-banner-sub">@shyam-dot • Open source enthusiast</p>
            </div>
          </div>
          <a
            href="https://github.com/shyam-dot"
            target="_blank"
            rel="noopener noreferrer"
            className="github-banner-btn"
            id="github-profile-link"
          >
            Visit Profile
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProjectsPage;
