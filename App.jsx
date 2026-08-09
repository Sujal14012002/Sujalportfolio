import { useState, useEffect, useRef } from 'react';
import './App.css';

const LINES = [
  { cmd: 'whoami', out: 'sujal_prajapati — full stack developer' },
  { cmd: 'cat stack.txt', out: 'react.js · node.js · express · sql · mongodb' },
  { cmd: 'status --current', out: 'building at Osiyatech, Indore' },
];

function Terminal() {
  const [typed, setTyped] = useState([]);
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [phase, setPhase] = useState('cmd'); // cmd -> out -> done

  useEffect(() => {
    if (lineIdx >= LINES.length) return;
    const current = LINES[lineIdx];
    const target = phase === 'cmd' ? current.cmd : current.out;

    if (charIdx < target.length) {
      const t = setTimeout(() => setCharIdx((c) => c + 1), phase === 'cmd' ? 45 : 12);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      if (phase === 'cmd') {
        setPhase('out');
        setCharIdx(0);
      } else {
        setTyped((arr) => [...arr, current]);
        setLineIdx((i) => i + 1);
        setCharIdx(0);
        setPhase('cmd');
      }
    }, phase === 'cmd' ? 350 : 500);
    return () => clearTimeout(t);
  }, [charIdx, phase, lineIdx]);

  const current = LINES[lineIdx];

  return (
    <div className="terminal" role="img" aria-label="Terminal showing developer introduction">
      <div className="terminal-bar">
        <span className="dot" style={{ background: '#FF5B1F' }} />
        <span className="dot" style={{ background: '#E8B23A' }} />
        <span className="dot" style={{ background: '#1F6F5C' }} />
        <span className="terminal-title">sujal@dev: ~/portfolio</span>
      </div>
      <div className="terminal-body">
        {typed.map((l, i) => (
          <div key={i} className="term-line">
            <div><span className="prompt">$</span> {l.cmd}</div>
            <div className="term-out">{l.out}</div>
          </div>
        ))}
        {current && (
          <div className="term-line">
            <div>
              <span className="prompt">$</span> {phase === 'cmd' ? current.cmd.slice(0, charIdx) : current.cmd}
              {phase === 'cmd' && <span className="cursor" />}
            </div>
            {phase === 'out' && (
              <div className="term-out">
                {current.out.slice(0, charIdx)}
                <span className="cursor" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Section({ id, eyebrow, title, children }) {
  const [ref, visible] = useReveal();
  return (
    <section id={id} className={`section ${visible ? 'is-visible' : ''}`} ref={ref}>
      <div className="section-head">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

const SKILLS = [
  { group: 'frontend', items: ['JavaScript', 'React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'] },
  { group: 'backend', items: ['Node.js', 'Express.js', 'REST APIs', 'SQL', 'MongoDB'] },
  { group: 'languages', items: ['JavaScript', 'Python', 'C', 'C++'] },
  { group: 'tools', items: ['Git', 'GitHub', 'Postman', 'Thunder Client', 'VS Code'] },
];

const PROJECTS = [
  {
    name: 'Full Stack Movie Streaming App',
    desc: 'Secure authentication with email verification via Nodemailer, and Cloudinary-backed media storage for streaming content.',
    tags: ['React', 'Node.js', 'Nodemailer', 'Cloudinary'],
    url: 'https://hollowywood.vercel.app/',
  },
  {
    name: 'QR Code Generator',
    desc: 'Production-level QR platform with real-time preview, instant download, and RESTful APIs for generation and data processing.',
    tags: ['React', 'Express', 'REST API'],
  },
  {
    name: 'Osiyatech Live Website',
    desc: 'Responsive company website with dynamic, API-driven content, built and shipped during a live internship engagement.',
    tags: ['React', 'Tailwind CSS', 'API Integration'],
  },
];

const ACHIEVEMENTS = [
  { title: 'Software Developer Internship Certificate — Osiyatech', url: 'https://drive.google.com/file/d/1spIefT1UzkoN0btEss_VFewj6dACpJP1/view?usp=sharing' },
  { title: 'Mathematics Competition Certificate', url: 'https://drive.google.com/file/d/19JAvUEQmi7g2rdDceBRwDND1xogLnzu0/view?usp=sharing' },
  { title: 'American Institute — Group Discussion Certificate', url: 'https://drive.google.com/file/d/16ukiTSTerqZtBFcroyMxtvbeUHsAtWKK/view?usp=sharing' },
  { title: 'American Institute — Completion Certificate (1st Prize)', url: 'https://drive.google.com/file/d/17EEGVyZUc75x0Ey24awKQH1tVG8bVRgG/view?usp=sharing' },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="app">
      <header className="nav">
        <span className="logo">sujal<span className="dot-accent">.</span>dev</span>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#about" onClick={() => setMenuOpen(false)}>about</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>skills</a>
          <a href="#work" onClick={() => setMenuOpen(false)}>work</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>projects</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>contact</a>
        </nav>
        <button
          className={menuOpen ? 'menu-btn open' : 'menu-btn'}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="hero-eyebrow">full stack developer / react · node · sql</p>
            <h1>Sujal Prajapati builds<br />interfaces that talk<br />to real backends.</h1>
            <p className="hero-sub">
              Computer Science undergrad at Radharaman Engineering College, currently shipping
              production features as a Software Developer Intern at Osiyatech, Indore.
            </p>
            <div className="hero-actions">
              <a className="btn-primary" href="#projects">See the work</a>
              <a className="btn-ghost" href="#contact">Get in touch</a>
            </div>
          </div>
          <Terminal />
        </section>

        <Section id="about" eyebrow="01 — about" title="Grounded in shipping, not just studying">
          <p className="lead">
            I'm a Full Stack Developer with hands-on experience building scalable web applications
            using React.js, Node.js, and SQL. My foundation is in backend APIs, responsive UI design,
            and the kind of problem-solving that only shows up once real users touch the product.
            I'm looking to contribute to real-world projects and keep growing as a software engineer.
          </p>
          <div className="about-grid">
            <div className="about-card">
              <span className="about-label">education</span>
              <p className="about-title">B.E. Computer Science</p>
              <p className="about-meta">Radharaman Engineering College, Bhopal · 2022 – 2026</p>
            </div>
            <div className="about-card">
              <span className="about-label">core subjects</span>
              <p className="about-title">DSA &amp; OOPs</p>
              <p className="about-meta">Applied through every project below</p>
            </div>
            <div className="about-card">
              <span className="about-label">how I work</span>
              <p className="about-title">Problem-solver, quick learner</p>
              <p className="about-meta">Adaptable, team-first, detail-driven</p>
            </div>
          </div>
        </Section>

        <Section id="skills" eyebrow="02 — skills" title="The stack I reach for">
          <div className="skills-grid">
            {SKILLS.map((s) => (
              <div className="skill-col" key={s.group}>
                <span className="skill-group">{s.group}</span>
                <ul>
                  {s.items.map((item) => (<li key={item}>{item}</li>))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="work" eyebrow="03 — experience" title="Currently at Osiyatech">
          <div className="work-card">
            <div className="work-top">
              <div>
                <p className="work-role">Software Developer Intern</p>
                <p className="work-org">Osiyatech, Indore</p>
              </div>
              <span className="work-date">Feb 2025 – May 2025</span>
            </div>
            <ul className="work-list">
              <li>Working on live full stack web applications using React.js, Node.js, Express.js, and SQL.</li>
              <li>Developed a production-level QR Code generation platform — frontend and backend.</li>
              <li>Designed RESTful APIs for QR generation, data processing, and downloads.</li>
              <li>Built reusable React components to improve performance and maintainability.</li>
              <li>Implemented responsive UI using Tailwind CSS and Bootstrap.</li>
              <li>Used Git &amp; GitHub for version control and team collaboration.</li>
            </ul>
          </div>
        </Section>

        <Section id="projects" eyebrow="04 — projects" title="Things I've built end to end">
          <div className="projects-grid">
            {PROJECTS.map((p) => {
              const Wrapper = p.url ? 'a' : 'div';
              const wrapperProps = p.url
                ? { href: p.url, target: '_blank', rel: 'noopener noreferrer' }
                : {};
              return (
                <Wrapper className="project-card" key={p.name} {...wrapperProps}>
                  <p className="project-name">{p.name}</p>
                  <p className="project-desc">{p.desc}</p>
                  <div className="project-tags">
                    {p.tags.map((t) => (<span key={t}>{t}</span>))}
                  </div>
                  {p.url && <span className="project-link">View live →</span>}
                </Wrapper>
              );
            })}
          </div>
        </Section>

        <Section id="achievements" eyebrow="05 — achievements" title="Marks along the way">
          <ul className="achv-list">
            {ACHIEVEMENTS.map((a) => (
              <li key={a.title}>
                {a.title}
                {a.url && (
                  <a className="achv-link" href={a.url} target="_blank" rel="noopener noreferrer">
                    View certificate →
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" eyebrow="06 — contact" title="Let's build something">
          <div className="contact-card">
            <p className="lead">
              Open to full-time and internship opportunities in full stack development.
              Reach out directly, or find me on the platforms below.
            </p>
            <div className="contact-links">
              <a href="mailto:prajapatisujal75@gmail.com">prajapatisujal75@gmail.com</a>
              <a href="tel:+916266161910">+91 62661 61910</a>
              <a href="https://www.linkedin.com/in/sujal-prajapati-44a0292a1/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://github.com/Sujal14012002" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="#">LeetCode</a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Sujal Prajapati</span>
        <span className="footer-mono">built with react.js</span>
      </footer>
    </div>
  );
}
