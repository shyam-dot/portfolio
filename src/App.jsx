import React, { useEffect, useState } from 'react';
import { LINKS, PROJECTS, SKILLS, WORK, AWARDS, INTERESTS } from './data';

const STACK_SLUGS = {
  React: 'react',
  TypeScript: 'typescript',
  FastAPI: 'fastapi',
  Python: 'python',
  Firebase: 'firebase',
  MongoDB: 'mongodb',
  'Express.js': 'express',
  'Node.js': 'nodejs',
  'Socket.io': 'socketio',
  'Leaflet.js': 'leaflet',
  JavaScript: 'javascript',
  'Tailwind CSS': 'tailwindcss',
  Flask: 'flask',
  'scikit-learn': 'scikitlearn',
};

const Icon = ({ slug }) => slug
  ? <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${slug}/${slug}-original.svg`} alt="" width="18" height="18" loading="lazy" onError={e => { e.currentTarget.style.display = 'none'; }} />
  : null;

const BrandMark = ({ size = 28 }) => (
  <img src="/favicon.jpg" alt="" width={size} height={size} className="brand-mark" />
);

const GitHubSvg = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const LinkedInSvg = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
  </svg>
);

const MailSvg = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);

const PhoneSvg = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

const ArrowUpRightSvg = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>
);

const ArrowRightSvg = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

function Glyph({ name, size = 20 }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  switch (name) {
    case 'user': return <svg {...p}><path d="M20 21a8 8 0 0 0-16 0" /><circle cx="12" cy="8" r="4" /></svg>;
    case 'users': return <svg {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
    case 'sliders': return <svg {...p}><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" /></svg>;
    case 'dna': return <svg {...p}><path d="M6 3c0 6 12 6 12 12s-12 6-12 6M18 3c0 6-12 6-12 12s12 6 12 6M7 7h10M7 17h10" /></svg>;
    case 'chart': return <svg {...p}><path d="M3 3v18h18M8 17v-5M13 17V8M18 17v-8" /></svg>;
    case 'layers': return <svg {...p}><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 12 12 17 22 12" /><polyline points="2 17 12 22 22 17" /></svg>;
    case 'pulse': return <svg {...p}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>;
    case 'shield': return <svg {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></svg>;
    case 'check': return <svg {...p}><circle cx="12" cy="12" r="9" /><path d="m9 12 2 2 4-4" /></svg>;
    case 'db': return <svg {...p}><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5M3 12c0 1.66 4 3 9 3s9-1.34 9-3" /></svg>;
    case 'sparkles': return <svg {...p}><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" /></svg>;
    case 'qr': return <svg {...p}><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><path d="M14 14h3v3h-3zM20 14v3M14 20h7" /></svg>;
    case 'search': return <svg {...p}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>;
    case 'bell': return <svg {...p}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" /></svg>;
    case 'target': return <svg {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></svg>;
    case 'map': return <svg {...p}><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" /><line x1="8" y1="2" x2="8" y2="18" /><line x1="16" y1="6" x2="16" y2="22" /></svg>;
    case 'pin': return <svg {...p}><path d="M12 22s7-5.5 7-12a7 7 0 1 0-14 0c0 6.5 7 12 7 12Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
    case 'route': return <svg {...p}><circle cx="6" cy="19" r="3" /><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" /><circle cx="18" cy="5" r="3" /></svg>;
    case 'doc': return <svg {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><polyline points="14 2 14 8 20 8" /><line x1="8" y1="13" x2="16" y2="13" /><line x1="8" y1="17" x2="13" y2="17" /></svg>;
    case 'calendar': return <svg {...p}><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>;
    case 'repeat': return <svg {...p}><polyline points="17 1 21 5 17 9" /><path d="M3 11V9a4 4 0 0 1 4-4h14" /><polyline points="7 23 3 19 7 15" /><path d="M21 13v2a4 4 0 0 1-4 4H3" /></svg>;
    case 'card': return <svg {...p}><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>;
    case 'zap': return <svg {...p}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>;
    case 'receipt': return <svg {...p}><path d="M4 2v20l3-2 3 2 2-2 2 2 3-2 3 2V2H4Z" /><line x1="8" y1="7" x2="16" y2="7" /><line x1="8" y1="11" x2="16" y2="11" /><line x1="8" y1="15" x2="12" y2="15" /></svg>;
    case 'wifi': return <svg {...p}><path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01" /></svg>;
    case 'brain': return <svg {...p}><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" /></svg>;
    case 'chat': return <svg {...p}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>;
    default: return <svg {...p}><circle cx="12" cy="12" r="8" /></svg>;
  }
}

const PROJECT_BADGE = {
  creditdna: 'dna',
  cloud: 'chart',
  lf: 'search',
  meet: 'pin',
  fin: 'card',
  pay: 'qr',
  fraud: 'shield',
  pdf: 'doc',
  stock: 'chart',
};

function InterestIcon({ id }) {
  const props = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  switch (id) {
    case 'problem-solving':
      return <svg {...props}><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" /></svg>;
    case 'tech-events':
      return <svg {...props}><path d="M8 21h8M12 17v4M7 4h10l1 5a6 6 0 0 1-12 0l1-5Z" /><path d="M4 5h2v3a3 3 0 0 1-2-3ZM20 5h-2v3a3 3 0 0 0 2-3Z" /></svg>;
    case 'emerging-tech':
      return <svg {...props}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>;
    case 'ai':
      return <svg {...props}><rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" /></svg>;
    case 'chess':
    default:
      return <svg {...props}><path d="M9 21h6M8 17h8l-1-5 2-4-2-3-3 1-3-1-2 3 2 4-1 5Z" /></svg>;
  }
}

function Flow({ p }) {
  return (
    <div className="wf-wrap" aria-label={`Workflow for ${p.name}: ${p.flow.map(s => `${s.title} (${s.sub})`).join(' to ')}`}>
      {p.flowTitle && <h4 className="pdetail-sub">{p.flowTitle}</h4>}
      <div className={`wf-grid cols-${p.flow.length}`}>
        {p.flow.map((step, i) => (
          <React.Fragment key={step.title}>
            <div className={`wf-step ${step.highlight ? 'hi' : ''}`}>
              <span className="wf-ico"><Glyph name={step.icon} size={20} /></span>
              <strong>{step.title}</strong>
              <small>{step.sub}</small>
            </div>
            {i < p.flow.length - 1 && (
              <span className="wf-arrow" aria-hidden="true"><ArrowRightSvg /></span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function Projects() {
  const [id, setId] = useState(PROJECTS[0].id);
  const p = PROJECTS.find(x => x.id === id);
  return (
    <section id="projects" className="sec">
      <h2>Projects</h2>
      <div className="explorer">
        <div className="plist" role="tablist" aria-label="Projects">
          {PROJECTS.map(x => (
            <button key={x.id} role="tab" aria-selected={x.id === id} className={x.id === id ? 'on' : ''} onClick={() => setId(x.id)}>
              <span>{x.name}</span><small>{x.kind}</small>
            </button>
          ))}
        </div>
        <article className="pdetail" role="tabpanel" key={p.id}>
          <div className="pdetail-head">
            <span className="pdetail-badge" aria-hidden="true"><Glyph name={PROJECT_BADGE[p.id]} size={26} /></span>
            <div>
              <h3>{p.name}</h3>
              <div className="ptags">
                {p.tags.map(t => <span key={t}>{t}</span>)}
              </div>
            </div>
          </div>
          <p className="pdetail-blurb">{p.blurb}</p>
          {p.flow.length > 0 && <Flow p={p} />}
          {p.features.length > 0 && (
            <div className="pfeatures">
              <h4 className="pdetail-sub">{p.featuresTitle}</h4>
              <div className="feature-grid">
                {p.features.map(f => (
                  <div key={f.label} className="feature-pill">
                    <span className="f-ico"><Glyph name={f.icon} size={16} /></span>
                    <span>{f.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {p.stack.length > 0 && <ul className="chips pstack">
            {p.stack.map(s => <li key={s}><Icon slug={STACK_SLUGS[s]} />{s}</li>)}
          </ul>}
          <div className="row pactions">
            {p.gh && (
              <a className="btn solid" href={p.gh} target="_blank" rel="noopener noreferrer">
                <GitHubSvg /><span>View code on GitHub</span>
              </a>
            )}
            {p.demo && (
              <a className="btn" href={p.demo} target="_blank" rel="noopener noreferrer">
                <ArrowUpRightSvg /><span>Live Demo</span>
              </a>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}

function About() {
  const [pick, setPick] = useState('React');
  const used = PROJECTS.filter(p => p.stack.includes(pick));
  return (
    <section id="about" className="sec">
      <h2>About</h2>
      <div className="cols about-cols">
        <div className="about-copy">
          <p className="about-lead">I’m a computer science student and aspiring software engineer. I like building practical applications, and I’ve worked on machine learning and data analysis too.</p>
          <ol className="ledger edu">
            <li><time>2024 to 2028</time><div><h3>B.E. Computer Science and Engineering</h3><p className="where">Meenakshi Sundararajan Engineering College, Chennai</p><p>CGPA 8.2</p></div></li>
          </ol>
          <div className="row"><a className="btn solid" href={LINKS.resume} download>Download resume</a></div>
        </div>
        <div className="about-skills">
          <h3 className="sh">Skills. Pick one to see where I used it.</h3>
          {Object.entries(SKILLS).map(([g, list]) => (
            <div key={g} className="sgroup">
              <h4>{g}</h4>
              <div className="chips big">
                {list.map(([n, slug]) => (
                  <button key={n} className={pick === n ? 'on' : ''} aria-pressed={pick === n} onClick={() => setPick(n)}><Icon slug={slug} />{n}</button>
                ))}
              </div>
            </div>
          ))}
          <p className="used" aria-live="polite">
            {used.length ? <><b>{pick}</b> in {used.map(u => u.name).join(', ')}.</> : <><b>{pick}</b>: used in coursework and the internship, not in a listed project.</>}
          </p>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="sec">
      <h2>Experience</h2>
      <div className="cols">
        <ol className="ledger">
          <li><time>{WORK.when}</time><div><h3>{WORK.title}</h3><p className="where">{WORK.where}</p>
            <ul className="pts">{WORK.points.map(p => <li key={p}>{p}</li>)}</ul></div></li>
        </ol>
        <div>
          <h3 className="sh">Achievements</h3>
          <ol className="ledger awards">
            {AWARDS.map(([a, e, w, href]) => <li key={e}><time>{a}</time><div><h3>{href ? <a className="achievement-link" href={href} target="_blank" rel="noopener noreferrer">{e}<ArrowUpRightSvg /></a> : e}</h3><p className="where">{w}</p></div></li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Interests() {
  return (
    <section id="interests" className="sec">
      <h2>Interests</h2>
      <p className="lead">What keeps me curious outside coursework and builds.</p>
      <div className="interests-grid">
        {INTERESTS.map((item, idx) => (
          <article key={item.id} className="interest-card">
            <div className="interest-top">
              <span className="interest-ico"><InterestIcon id={item.id} /></span>
              <span className="interest-num">0{idx + 1}</span>
            </div>
            <span className="interest-tag">{item.tag}</span>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [st, setSt] = useState('idle');
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const send = async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    setSt('sending');
    try {
      const r = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(f),
      });
      if (r.ok) { setSt('ok'); e.target.reset(); } else setSt('err');
    } catch { setSt('err'); }
  };

  return (
    <section id="contact" className="sec contact-sec">
      <div className="wrapin">
        <div className="contact-info">
          <p className="contact-pill"><i /> Available for software engineering roles &amp; internships</p>
          <h2>Let’s build something.</h2>
          <p className="lead">Have a role, project idea, or question? Drop a note in the form or reach out directly through any channel below.</p>
          <div className="reach-cards">
            <div className="reach-card email-card">
              <a href={`mailto:${LINKS.email}`} className="reach-main">
                <span className="reach-ico"><MailSvg /></span>
                <span>
                  <small>Email</small>
                  <strong>{LINKS.email}</strong>
                </span>
              </a>
              <button type="button" className="copy-btn" onClick={copyEmail} aria-label="Copy email address">
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <a className="reach-card" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
              <span className="reach-ico"><LinkedInSvg /></span>
              <span>
                <small>LinkedIn</small>
                <strong>in/shyam013</strong>
              </span>
              <span className="reach-arrow"><ArrowUpRightSvg /></span>
            </a>
            <a className="reach-card" href={LINKS.github} target="_blank" rel="noopener noreferrer">
              <span className="reach-ico"><GitHubSvg /></span>
              <span>
                <small>GitHub</small>
                <strong>@shyam-dot</strong>
              </span>
              <span className="reach-arrow"><ArrowUpRightSvg /></span>
            </a>
            <a className="reach-card" href={`tel:${LINKS.phone}`}>
              <span className="reach-ico"><PhoneSvg /></span>
              <span>
                <small>Phone</small>
                <strong>+91 88255 57169</strong>
              </span>
              <span className="reach-arrow"><ArrowUpRightSvg /></span>
            </a>
          </div>
        </div>
        <div className="contact-panel">
          <div className="panel-head">
            <h3>Send a direct message</h3>
          </div>
          <form onSubmit={send}>
            <input name="company" tabIndex="-1" autoComplete="off" aria-hidden="true" className="hp" />
            <div className="form-row">
              <label>Name<input name="name" placeholder="Your name" required maxLength="100" autoComplete="name" /></label>
              <label>Email<input name="email" type="email" placeholder="you@example.com" required maxLength="200" autoComplete="email" /></label>
            </div>
            <label>Message<textarea name="message" rows="5" placeholder="Tell me about the role or project..." required maxLength="5000" /></label>
            <div className="form-foot">
              <button className="btn solid" disabled={st === 'sending'}>{st === 'sending' ? 'Sending...' : 'Send message'}</button>
              <p className={`status ${st}`} role="status">
                {st === 'ok' && 'Sent. I will reply by email.'}
                {st === 'err' && `Could not send. Email ${LINKS.email} instead.`}
              </p>
            </div>
          </form>
        </div>
      </div>
      <footer className="foot">
        <span className="foot-brand"><BrandMark size={22} /> Shyam R S</span>
        <span>© {new Date().getFullYear()} · Chennai, India</span>
      </footer>
    </section>
  );
}

const NAV = [['top', 'Home'], ['about', 'About'], ['projects', 'Projects'], ['experience', 'Experience'], ['interests', 'Interests'], ['contact', 'Contact']];

export default function App() {
  const [active, setActive] = useState('top');
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    NAV.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <header className="nav">
        <a href="#top" className="brand"><BrandMark /><span>Shyam R S</span></a>
        <button className="menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="links" className={open ? 'open' : ''}>
          {NAV.map(([id, l]) => <a key={id} href={`#${id}`} className={active === id ? 'on' : ''} onClick={() => setOpen(false)}>{l}</a>)}
        </nav>
      </header>
      <main>
        <section id="top" className="hero">
          <div className="hero-text">
            <p className="status-pill"><i /> Open to software engineer roles and internships</p>
            <h1 aria-label="Shyam R S">{[...'Shyam R S'].map((c, i) => <span key={i} aria-hidden="true" style={{ animationDelay: `${i * 55}ms` }}>{c === ' ' ? '\u00A0' : c}</span>)}</h1>
            <p className="sub">Aspiring software engineer in Chennai. I build web apps with React, Node.js, Python and Firebase.</p>
            <div className="row">
              <a className="btn solid" href="#projects">See projects</a>
              <a className="btn" href={LINKS.resume} download>Download resume</a>
            </div>
            <dl className="facts">
              <div><dt>Studying</dt><dd>B.E. CSE, CGPA 8.2</dd></div>
              <div><dt>Interned at</dt><dd>OneYes Infotech</dd></div>
              <div>
                <dt>GitHub</dt>
                <dd>
                  <a className="fact-box" href={LINKS.github} target="_blank" rel="noopener noreferrer">
                    <GitHubSvg /><span>github.com/shyam-dot</span><ArrowUpRightSvg />
                  </a>
                </dd>
              </div>
              <div>
                <dt>LinkedIn</dt>
                <dd>
                  <a className="fact-box" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                    <LinkedInSvg /><span>linkedin.com/in/shyam013</span><ArrowUpRightSvg />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
        <About />
        <Projects />
        <Experience />
        <Interests />
        <Contact />
      </main>
    </>
  );
}
