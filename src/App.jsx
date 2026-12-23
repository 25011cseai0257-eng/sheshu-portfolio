import React, { useEffect, useState } from "react";

const skills = [
  { icon: "⌘", title: "Programming", desc: "Building logic and problem-solving fundamentals.", tags: ["C", "JavaScript"] },
  { icon: "▧", title: "Web Development", desc: "Creating clean, responsive interfaces for the web.", tags: ["HTML", "CSS", "JavaScript"] },
  { icon: "✳", title: "AI & ML", desc: "Exploring intelligent systems and practical AI use cases.", tags: ["AI concepts", "ML fundamentals"] },
  { icon: "⚙", title: "Tools & Workflow", desc: "Developing projects and managing code as I learn.", tags: ["VS Code", "Git", "Firebase"] },
];

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Education", "#education"]];
  return <header className="site-header"><nav className="nav container">
    <a className="logo" href="#home"><span className="logo-mark">S.</span><span>SHESHU<span className="logo-dot">/</span>DEV</span></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? "✕" : "☰"}</button>
    <div className={`nav-links ${open ? "open" : ""}`}>
      {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let's talk ↗</a>
    </div>
  </nav></header>;
}

function Hero() {
  return <section className="hero section container" id="home">
    <div className="hero-copy reveal">
      <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR LEARNING & COLLABORATION</div>
      <p className="hero-kicker">HELLO, I'M</p>
      <h1>Pabba<br /><span className="name-accent">Sheshu</span><span className="hero-period">.</span></h1>
      <h2>Computer Science Student <span className="muted">/</span> AI & ML Enthusiast</h2>
      <p className="hero-description">I enjoy turning ideas into useful digital experiences. Currently learning, building projects, and exploring the possibilities of technology.</p>
      <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work ↗</a><a className="text-link" href="#contact">Get in touch ↗</a></div>
      <div className="hero-meta"><span>⌖ India</span><span className="meta-divider" /><span>♧ CSE (AI & ML)</span></div>
    </div>
    <div className="hero-art reveal">
      <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
      <div className="art-card">
        <div className="art-card-top"><span>MY CURRENT MODE</span><span className="live-dot" /></div>
        <div className="code-window"><div className="window-dots"><b /><b /><b /><span>developer.js</span></div>
          <div className="code-lines">
            <p><span className="code-purple">const</span> <span className="code-green">developer</span> = {"{"}</p>
            <p className="indent"><span className="code-blue">name</span>: <span className="code-yellow">'Sheshu'</span>,</p>
            <p className="indent"><span className="code-blue">focus</span>: <span className="code-yellow">'AI & Web'</span>,</p>
            <p className="indent"><span className="code-blue">mindset</span>: <span className="code-yellow">'Keep building'</span>,</p>
            <p className="indent"><span className="code-blue">status</span>: <span className="code-yellow">'Learning'</span></p>
            <p>{"};"}</p><p className="code-comment">// turning curiosity into code ✦</p>
          </div>
        </div>
        <div className="art-card-bottom"><span>CREATIVE THINKING</span><span>↗ 2026</span></div>
      </div>
      <div className="floating-chip chip-top">✳ AI + ML</div><div className="floating-chip chip-bottom">⌘ BUILD / LEARN / REPEAT</div><div className="hero-spark">✳</div>
    </div>
    <a className="scroll-cue" href="#about">SCROLL TO EXPLORE ↓</a>
  </section>;
}

function SectionHeading({ number, eyebrow, title, accent, intro }) {
  return <div className="section-heading reveal"><p className="eyebrow">{number} / {eyebrow}</p><h2>{title} <span className="accent-text">{accent}</span></h2>{intro && <p className="section-intro">{intro}</p>}</div>;
}

function About() {
  return <section className="section about-section" id="about"><div className="container">
    <SectionHeading number="01" eyebrow="A LITTLE INTRO" title="Curious by nature." accent="Builder by choice." />
    <div className="about-grid"><div className="about-lead reveal"><p className="large-copy">I'm a Computer Science student specializing in <span className="highlight">Artificial Intelligence & Machine Learning</span>.</p></div>
      <div className="about-detail reveal"><p>I like exploring how technology works and using what I learn to create practical projects. My current focus is strengthening my programming fundamentals, learning web development, and understanding how AI can make everyday workflows smarter.</p><p>I'm at the beginning of my developer journey, and I believe every project is an opportunity to learn something new.</p><div className="about-note"><span className="note-icon">✳</span><span>One step at a time. One project at a time.</span></div></div>
    </div></div></section>;
}

function Skills() {
  return <section className="section skills-section" id="skills"><div className="container">
    <SectionHeading number="02" eyebrow="WHAT I'M LEARNING" title="Tools in my" accent="toolbox." intro="A growing set of technologies and concepts I use while learning and building." />
    <div className="skills-grid">{skills.map(skill => <article className="skill-card reveal" key={skill.title}><div className="skill-icon">{skill.icon}</div><h3>{skill.title}</h3><p>{skill.desc}</p><div className="tag-list">{skill.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}</div>
    <p className="skills-footnote">* Skills shown reflect my current learning and project experience. This list will grow as I build.</p>
  </div></section>;
}

function Projects() {
  return <section className="section projects-section" id="projects"><div className="container">
    <SectionHeading number="03" eyebrow="SELECTED WORK" title="Ideas into" accent="projects." intro="A look at what I'm building and experimenting with." />
    <article className="project-card reveal"><div className="project-visual"><div className="project-window"><div className="project-window-bar"><span /><span /><span /><b>eventflow.app</b></div><div className="event-ui"><div className="event-ui-head"><span className="mini-brand">✳ eventflow</span><span className="mini-avatar">S</span></div><div className="event-ui-title">Your campus.<br /><em>In sync.</em></div><div className="event-ui-stats"><div><b>01</b><small>DISCOVER</small></div><div><b>02</b><small>REGISTER</small></div><div><b>03</b><small>CONNECT</small></div></div><div className="event-ui-bar"><span /></div></div></div><span className="visual-caption">FEATURED PROJECT / 001</span></div>
      <div className="project-info"><div className="project-overline">HACKATHON PROJECT · AI + WEB</div><h3>EventFlow <span>AI.</span></h3><p>A college event management platform concept that connects student registrations, volunteer workflows, attendance, feedback, and certificates in one streamlined experience.</p><div className="project-flow"><span>Discover</span> → <span>Register</span> → <span>Check-in</span> → <span>Feedback</span></div><div className="tag-list"><span>HTML / CSS / JS</span><span>Firebase</span><span>AI workflow</span></div><div className="project-actions"><a className="button button-primary" href="https://github.com/" target="_blank" rel="noreferrer">View GitHub ↗</a><span className="project-status"><span className="status-dot" /> Project in progress</span></div></div>
    </article>
    <div className="project-placeholder reveal"><div className="placeholder-plus">+</div><div><h3>More projects are on the way.</h3><p>I'm continuously learning and adding new work to this space.</p></div><span className="placeholder-label">NEXT UP / 002</span></div>
  </div></section>;
}

function Education() {
  return <section className="section education-section" id="education"><div className="container">
    <SectionHeading number="04" eyebrow="THE JOURNEY SO FAR" title="Learning is the" accent="work." />
    <div className="timeline reveal"><div className="timeline-line" />
      <div className="timeline-item"><span className="timeline-point" /><div className="timeline-date">CURRENTLY</div><div><h3>B.Tech — Computer Science & Engineering (AI & ML)</h3><p>Undergraduate student building a foundation in computer science, programming, and artificial intelligence.</p><span className="timeline-label">UNDERGRADUATE STUDIES</span></div></div>
      <div className="timeline-item"><span className="timeline-point" /><div className="timeline-date">ONGOING</div><div><h3>Projects & Practical Learning</h3><p>Applying classroom concepts through coding practice and projects such as EventFlow AI.</p><span className="timeline-label">LEARN BY BUILDING</span></div></div>
    </div>
  </div></section>;
}

function Contact() {
  return <section className="contact-section section" id="contact"><div className="container contact-inner reveal"><p className="eyebrow">05 / HAVE AN IDEA?</p><h2>Let's make<br /><span className="contact-outline">something useful.</span></h2><p className="contact-copy">Open to learning opportunities, collaborations, and connecting with fellow builders.</p><a className="button contact-button" href="mailto:your.email@example.com">Say hello ↗</a><div className="contact-orbit">✳</div></div></section>;
}

export default function App() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => { window.removeEventListener("scroll", onScroll); observer.disconnect(); };
  }, []);
  return <>
    <div className="noise" /><Header /><main><Hero /><About /><Skills /><Projects /><Education /><Contact /></main>
    <footer className="footer"><div className="container footer-inner"><a className="logo" href="#home"><span className="logo-mark">S.</span><span>SHESHU<span className="logo-dot">/</span>DEV</span></a><p>Designed & built with curiosity. © {new Date().getFullYear()} Pabba Sheshu</p><div className="social-links"><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">GH</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a></div></div></footer>
    <button className={`back-top ${showTop ? "visible" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">↑</button>
  </>;
}
