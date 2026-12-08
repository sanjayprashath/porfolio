import { useState, useEffect } from 'react';
import {
  Code2,
  Cpu,
  Film,
  Terminal,
  Sparkles,
  Mail,
  ExternalLink,
  Copy,
  Check,
  ArrowRight,
  Layers,
} from 'lucide-react';

const GithubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FOCUS_WORDS = ['Coding', 'Software Applications', 'Creative Editing', 'AI & ML'];

const SKILLS = [
  {
    name: 'Python',
    level: '90%',
    tag: 'AI / ML & Scripting',
    desc: 'Building intelligent models, automation scripts, and backend logic with clean Pythonic architecture.',
    icon: Terminal,
  },
  {
    name: 'Java',
    level: '85%',
    tag: 'OOP & Applications',
    desc: 'Designing structured, object-oriented software applications and solving algorithmic challenges.',
    icon: Layers,
  },
  {
    name: 'C++',
    level: '82%',
    tag: 'DSA & Performance',
    desc: 'Writing high-performance code, mastering data structures, algorithms, and memory efficiency.',
    icon: Cpu,
  },
];

const PROJECTS = [
  {
    title: 'NeuralVision Classifier',
    desc: 'An AI/ML image classification pipeline built with Python, featuring real-time inference and a clean evaluation dashboard.',
    tech: ['Python', 'Machine Learning', 'OpenCV'],
    github: 'https://github.com/sanjayprashath',
  },
  {
    title: 'TaskFlow Desktop Suite',
    desc: 'A modular software application engineered in Java for managing developer workflows, schedules, and project milestones.',
    tech: ['Java', 'OOP', 'SQLite'],
    github: 'https://github.com/sanjayprashath',
  },
  {
    title: 'AlgoBench C++ Engine',
    desc: 'A high-speed benchmarking tool in C++ to visualize and compare sorting, graph, and dynamic programming algorithms.',
    tech: ['C++', 'STL', 'Algorithms'],
    github: 'https://github.com/sanjayprashath',
  },
];

export default function App() {
  const [cursor, setCursor] = useState({ x: -500, y: -500 });
  const [wordIndex, setWordIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % FOCUS_WORDS.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('sanjayprashath5@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Background Effects */}
      <div className="bg-grid" />
      <div className="ambient-orb orb-1" />
      <div className="ambient-orb orb-2" />
      <div
        className="cursor-glow"
        style={{ left: `${cursor.x}px`, top: `${cursor.y}px` }}
      />

      {/* Floating Navbar */}
      <header className="navbar">
        <nav className="nav-inner">
          <a href="#hero" className="nav-logo">
            <span className="nav-dot" />
            SANJAY.DEV
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          <a href="#contact" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
            Let&apos;s Talk
          </a>
        </nav>
      </header>

      <main className="container">
        {/* HERO SECTION */}
        <section id="hero" style={{ paddingTop: '96px', paddingBottom: '72px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 14px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.09)',
              marginBottom: '26px',
            }}
          >
            <span className="pulse-dot" />
            <span className="font-mono" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              UG Student · AI &amp; ML Department
            </span>
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.4rem)',
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              marginBottom: '20px',
            }}
          >
            Hi, I&apos;m <br />
            <span className="gradient-text">SANJAY PRASHATH C B</span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(1.05rem, 2vw, 1.3rem)',
              color: 'var(--text-secondary)',
              maxWidth: '660px',
              lineHeight: 1.65,
              marginBottom: '34px',
            }}
          >
            Passionate about{' '}
            <span
              className="font-mono"
              style={{
                color: 'var(--accent-cyan)',
                fontWeight: 600,
                borderBottom: '1px dashed var(--accent-cyan)',
                paddingBottom: '2px',
              }}
            >
              {FOCUS_WORDS[wordIndex]}
            </span>
            . I blend logical problem-solving with creative execution to build
            impactful software applications.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
            <a href="#projects" className="btn btn-primary">
              Explore Projects <ArrowRight size={18} />
            </a>
            <a
              href="https://github.com/sanjayprashath"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <GithubIcon size={18} /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sanjayprashath-c-b-b3a2a1383"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <LinkedinIcon size={18} /> LinkedIn
            </a>
          </div>
        </section>

        {/* ABOUT / WHAT I DO */}
        <section id="about">
          <div className="section-header">
            <div className="section-tag">
              <Sparkles size={14} /> 01 / What I Do
            </div>
            <h2 className="section-title">Where Logic Meets Creativity</h2>
          </div>

          <div className="grid-3">
            <div className="glass-card" style={{ padding: '28px' }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'rgba(0, 240, 255, 0.12)',
                  color: 'var(--accent-cyan)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '18px',
                }}
              >
                <Code2 size={22} />
              </div>
              <h3 className="font-display" style={{ fontSize: '1.2rem', marginBottom: '10px' }}>
                Coding &amp; Problem Solving
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.6 }}>
                Writing clean, efficient code across Python, Java, and C++ while
                exploring AI &amp; Machine Learning concepts.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '28px' }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'rgba(139, 92, 246, 0.14)',
                  color: 'var(--accent-violet)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '18px',
                }}
              >
                <Terminal size={22} />
              </div>
              <h3 className="font-display" style={{ fontSize: '1.2rem', marginBottom: '10px' }}>
                Software Applications
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.6 }}>
                Designing and developing reliable software applications from the
                ground up with a focus on usability and performance.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '28px' }}>
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'rgba(16, 185, 129, 0.14)',
                  color: 'var(--accent-emerald)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '18px',
                }}
              >
                <Film size={22} />
              </div>
              <h3 className="font-display" style={{ fontSize: '1.2rem', marginBottom: '10px' }}>
                Creative Editing
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.6 }}>
                Crafting engaging visual stories and sharp edits—bringing an eye
                for detail, pacing, and aesthetics to every project.
              </p>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills">
          <div className="section-header">
            <div className="section-tag">
              <Cpu size={14} /> 02 / Tech Stack
            </div>
            <h2 className="section-title">Core Languages &amp; Tools</h2>
          </div>

          <div className="grid-3">
            {SKILLS.map((skill) => {
              const Icon = skill.icon;
              return (
                <div key={skill.name} className="glass-card" style={{ padding: '28px' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '14px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Icon size={20} color="var(--accent-cyan)" />
                      <h3 className="font-display" style={{ fontSize: '1.25rem' }}>
                        {skill.name}
                      </h3>
                    </div>
                    <span className="tag-pill">{skill.tag}</span>
                  </div>

                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    {skill.desc}
                  </p>

                  <div className="skill-track">
                    <div className="skill-fill" style={{ width: skill.level }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects">
          <div className="section-header">
            <div className="section-tag">
              <Code2 size={14} /> 03 / Featured Work
            </div>
            <h2 className="section-title">Selected Projects</h2>
          </div>

          <div className="grid-3">
            {PROJECTS.map((project) => (
              <div
                key={project.title}
                className="glass-card"
                style={{
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '12px',
                    }}
                  >
                    <h3 className="font-display" style={{ fontSize: '1.25rem' }}>
                      {project.title}
                    </h3>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>
                  <p
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.92rem',
                      lineHeight: 1.6,
                      marginBottom: '20px',
                    }}
                  >
                    {project.desc}
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {project.tech.map((t) => (
                    <span key={t} className="tag-pill">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" style={{ paddingBottom: '110px' }}>
          <div
            className="glass-card"
            style={{
              padding: '44px 36px',
              textAlign: 'center',
              background:
                'linear-gradient(145deg, rgba(16, 19, 28, 0.9), rgba(139, 92, 246, 0.08))',
            }}
          >
            <div className="section-tag" style={{ justifyContent: 'center' }}>
              <Mail size={14} /> 04 / Get In Touch
            </div>
            <h2 className="section-title" style={{ marginBottom: '14px' }}>
              Let&apos;s Build Something Together
            </h2>
            <p
              style={{
                color: 'var(--text-secondary)',
                maxWidth: '540px',
                margin: '0 auto 28px',
                lineHeight: 1.6,
              }}
            >
              Open to collaborating on AI/ML projects, software applications, or
              creative editing work. Reach out anytime!
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '12px',
                marginBottom: '28px',
              }}
            >
              <a href="mailto:sanjayprashath5@gmail.com" className="btn btn-primary">
                <Mail size={18} /> sanjayprashath5@gmail.com
              </a>
              <button onClick={handleCopyEmail} className="btn btn-secondary">
                {copied ? <Check size={18} color="var(--accent-emerald)" /> : <Copy size={18} />}
                {copied ? 'Copied!' : 'Copy Email'}
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '18px' }}>
              <a
                href="https://github.com/sanjayprashath"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
                style={{ padding: '10px 16px' }}
              >
                <GithubIcon size={18} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/sanjayprashath-c-b-b3a2a1383"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
                style={{ padding: '10px 16px' }}
              >
                <LinkedinIcon size={18} /> LinkedIn
              </a>
              <a
                href="https://www.instagram.com/sanjay_prashath/"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
                style={{ padding: '10px 16px' }}
              >
                <InstagramIcon size={18} /> Instagram
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer
        style={{
          borderTop: '1px solid var(--border-subtle)',
          padding: '24px',
          textAlign: 'center',
          color: 'var(--text-secondary)',
          fontSize: '0.85rem',
          position: 'relative',
          zIndex: 2,
        }}
      >
        © {new Date().getFullYear()} SANJAY PRASHATH C B · Built with React
      </footer>
    </>
  );
}
