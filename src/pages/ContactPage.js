import React, { useState } from 'react';
import './ContactPage.css';

const contactLinks = [
  {
    id: 'email',
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: 'Email',
    value: 'shyamshyamshyam13@gmail.com',
    href: 'mailto:shyamshyamshyam13@gmail.com',
    color: 'purple',
    description: 'Best way to reach me',
  },
  {
    id: 'github',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    label: 'GitHub',
    value: 'github.com/shyam-dot',
    href: 'https://github.com/shyam-dot',
    color: 'cyan',
    description: 'Check out my projects',
  },
  {
    id: 'linkedin',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
      </svg>
    ),
    label: 'LinkedIn',
    value: 'linkedin.com/in/shyam013',
    href: 'https://www.linkedin.com/in/shyam013/',
    color: 'blue',
    description: 'Connect professionally',
  },
  {
    id: 'phone',
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
    label: 'Phone',
    value: '+91 8825557169',
    href: 'tel:+918825557169',
    color: 'green',
    description: 'Call me anytime',
  },
];

const colorStyles = {
  purple: { bg: 'rgba(124,58,237,0.12)', border: 'rgba(124,58,237,0.3)', icon: 'rgba(124,58,237,0.2)', iconBorder: 'rgba(124,58,237,0.4)', color: '#a78bfa' },
  cyan: { bg: 'rgba(6,182,212,0.12)', border: 'rgba(6,182,212,0.3)', icon: 'rgba(6,182,212,0.2)', iconBorder: 'rgba(6,182,212,0.4)', color: '#67e8f9' },
  blue: { bg: 'rgba(59,130,246,0.12)', border: 'rgba(59,130,246,0.3)', icon: 'rgba(59,130,246,0.2)', iconBorder: 'rgba(59,130,246,0.4)', color: '#93c5fd' },
  green: { bg: 'rgba(16,185,129,0.12)', border: 'rgba(16,185,129,0.3)', icon: 'rgba(16,185,129,0.2)', iconBorder: 'rgba(16,185,129,0.4)', color: '#6ee7b7' },
};

const WEB3FORMS_KEY = 'da9ca621-1192-4b5c-b20e-2ee8dfb087cc';

function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [hoveredCard, setHoveredCard] = useState(null);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: formData.name,
          email: formData.email,
          subject: formData.subject || 'Contact from Portfolio',
          message: formData.message,
          from_name: 'Portfolio Contact Form',
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 4000);
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <div className="contact-page page-wrapper">
      <div className="contact-bg-blob contact-blob-1" />
      <div className="contact-bg-blob contact-blob-2" />

      <div className="container">
        <div className="page-header">
          <span className="section-tag">Get In Touch</span>
          <h1 className="section-title">Contact Me</h1>
          <p className="section-subtitle">
            Have a project in mind or want to collaborate? Let's make something great together!
          </p>
        </div>

        {/* Location badge */}
        <div className="location-banner" id="location-banner">
          <div className="location-dot" />
          <span>📍 Based in Chennai, Tamil Nadu, India — Open to remote opportunities worldwide</span>
        </div>

        <div className="contact-grid">
          {/* Contact Links */}
          <div className="contact-links-section" id="contact-links">
            <h2 className="contact-section-heading">Let's Connect</h2>
            <div className="contact-cards-list">
              {contactLinks.map((link) => {
                const styles = colorStyles[link.color];
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target={link.id !== 'email' && link.id !== 'phone' ? '_blank' : undefined}
                    rel={link.id !== 'email' && link.id !== 'phone' ? 'noopener noreferrer' : undefined}
                    className="contact-link-card"
                    id={`contact-${link.id}`}
                    onMouseEnter={() => setHoveredCard(link.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    style={hoveredCard === link.id ? {
                      background: styles.bg,
                      borderColor: styles.border,
                      boxShadow: `0 8px 30px ${styles.bg}`,
                    } : {}}
                  >
                    <div
                      className="contact-card-icon"
                      style={{ background: styles.icon, border: `1px solid ${styles.iconBorder}`, color: styles.color }}
                    >
                      {link.icon}
                    </div>
                    <div className="contact-card-info">
                      <div className="contact-card-top">
                        <span className="contact-card-label">{link.label}</span>
                        <span className="contact-card-desc">{link.description}</span>
                      </div>
                      <p className="contact-card-value" style={hoveredCard === link.id ? { color: styles.color } : {}}>
                        {link.value}
                      </p>
                    </div>
                    <div className="contact-card-arrow">
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Contact Form — Web3Forms */}
          <div className="contact-form-section" id="contact-form-section">
            <h2 className="contact-section-heading">Send a Message</h2>

            {status === 'success' && (
              <div className="form-alert form-alert-success" id="form-success-alert">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Message sent! I'll get back to you soon 🎉</span>
              </div>
            )}

            {status === 'error' && (
              <div className="form-alert form-alert-error" id="form-error-alert">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Something went wrong. Please try again or email me directly.</span>
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit} id="contact-form">
              {/* Web3Forms honeypot for spam protection */}
              <input type="checkbox" name="botcheck" className="form-hidden" style={{ display: 'none' }} />

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Bruce Wayne"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="batman@gotham.com"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Project Collaboration"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-input form-textarea"
                  placeholder="Tell me about your project or just say hello..."
                  required
                  rows={6}
                />
              </div>

              <button
                type="submit"
                className={`form-submit ${status === 'success' ? 'submitted' : ''}`}
                id="btn-submit-contact"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <>
                    <div className="form-spinner" />
                    Sending...
                  </>
                ) : status === 'success' ? (
                  <>
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Message Sent! ✨
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    Send Message
                  </>
                )}
              </button>


            </form>
          </div>
        </div>

        {/* Footer */}
        <footer className="site-footer" id="site-footer">
          <div className="footer-inner">
            <p className="footer-name">
              <span className="gradient-text">Shyam R S</span>
            </p>
            <p className="footer-tagline">B.E. CSE Student · Developer · Data Analyst</p>
            <div className="footer-links">
              <a href="https://github.com/shyam-dot" target="_blank" rel="noopener noreferrer" id="footer-github">GitHub</a>
              <a href="https://www.linkedin.com/in/shyam013/" target="_blank" rel="noopener noreferrer" id="footer-linkedin">LinkedIn</a>
              <a href="mailto:shyamshyamshyam13@gmail.com" id="footer-email">Email</a>
            </div>
            <p className="footer-copy">
              © {new Date().getFullYear()} Shyam R S. Built with React · Designed with ❤️
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default ContactPage;
