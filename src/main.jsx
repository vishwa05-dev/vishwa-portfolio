import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Mail, Phone,
  Github, Linkedin, Code2, Layers3, BriefcaseBusiness, GraduationCap,
  Sparkles, ExternalLink, Download, CheckCircle2, MapPin, Send
} from "lucide-react";
import "./styles.css";

const navItems = [
  ["Home", "home"], ["About", "about"], ["Skills", "skills"],
  ["Experience", "experience"], ["Projects", "projects"], ["Contact", "contact"]
];

const skills = [
  { name: "Java", group: "Backend", level: "Core" },
  { name: "Spring Boot", group: "Backend", level: "Project experience" },
  { name: "SQL", group: "Database", level: "Core" },
  { name: "JavaScript", group: "Frontend", level: "Core" },
  { name: "React.js", group: "Frontend", level: "Project experience" },
  { name: "TypeScript", group: "Frontend", level: "Project experience" },
  { name: "HTML & CSS", group: "Frontend", level: "Core" },
  { name: "GitHub", group: "Tools", level: "Working knowledge" },
  { name: "Team collaboration", group: "Professional", level: "Strength" },
  { name: "Problem solving", group: "Professional", level: "Strength" }
];

const projects = [
  {
    number: "01",
    title: "Hall Booking Management System",
    type: "Web application",
    description: "A hall reservation and scheduling platform designed to simplify availability checks, booking operations and administration.",
    details: ["User registration and login", "Hall availability checking", "Booking management", "Admin and user authorization", "Responsive React interface"],
    stack: ["React.js", "JavaScript", "HTML", "CSS"],
    tone: "violet",
    mark: "HB"
  },
  {
    number: "02",
    title: "E-Commerce Web Application",
    type: "Full stack application",
    description: "A full-stack e-commerce application built as an internship project, with a responsive and user-friendly shopping interface.",
    details: ["Full-stack application development", "Responsive frontend", "Modern UI components", "Hands-on software development lifecycle"],
    stack: ["Java", "Spring Boot", "SQL", "HTML", "CSS", "JavaScript"],
    tone: "cyan",
    mark: "EC"
  }
];

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Keep the navigation highlight synchronized with the section currently on screen.
  React.useEffect(() => {
    const sectionIds = navItems.map(([, id]) => id);
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: [0, 0.1, 0.25, 0.5] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("vishwaveerasamy06@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "mailto:vishwaveerasamy06@gmail.com";
    }
  };

  return (
    <div className="site-shell">
      <div className="noise" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); goTo("home"); }}>
          <span className="brand-symbol">V<span>.</span></span>
          <span className="brand-name">VISHWA V</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, id]) => (
            <button key={id} className={active === id ? "nav-link active" : "nav-link"} onClick={() => goTo(id)}>
              {label}
            </button>
          ))}
        </nav>
        <a className="nav-cta" href="mailto:vishwaveerasamy06@gmail.com">Let's talk <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            {navItems.map(([label, id]) => <button key={id} onClick={() => goTo(id)}>{label}<ArrowUpRight size={16}/></button>)}
            <a href="mailto:vishwaveerasamy06@gmail.com">Contact me <ArrowUpRight size={16}/></a>
          </motion.nav>
        )}
      </AnimatePresence>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <motion.div className="eyebrow" initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .15 }}>
                <span className="status-dot" /> AVAILABLE FOR ENTRY-LEVEL OPPORTUNITIES
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .85, delay: .25 }}>
                Building digital<br/><span className="gradient-text">experiences</span><br/>with purpose<span className="accent">.</span>
              </motion.h1>
              <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .65 }}>
                I'm <strong>Vishwa V</strong>, a Full Stack Web Developer focused on creating responsive web applications with Java, React.js and modern web technologies.
              </motion.p>
              <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .8 }}>
                <button className="button-primary" onClick={() => goTo("projects")}>Explore my work <ArrowUpRight size={17}/></button>
                <button className="button-quiet" onClick={() => goTo("contact")}>Get in touch <ArrowRight size={16}/></button>
              </motion.div>
              <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
                <span><MapPin size={14}/> India</span><i/> <span>Information Technology Graduate</span>
              </motion.div>
            </div>
            <motion.div className="hero-art" initial={{ opacity: 0, scale: .82, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.1, delay: .3, ease: "easeOut" }}>
              <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
              <motion.div className="core-orb" animate={{ y: [0, -13, 0], rotate: [0, 7, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                <div className="orb-glow"/><span>V<span className="accent">.</span></span>
              </motion.div>
              <motion.div className="float-card code-card" animate={{ y: [0, -8, 0] }} transition={{ duration: 4.5, repeat: Infinity }}>
                <Code2 size={17}/><span>FULL STACK</span><b>Developer</b>
              </motion.div>
              <motion.div className="float-card stack-card" animate={{ y: [0, 9, 0] }} transition={{ duration: 5, repeat: Infinity }}>
                <Layers3 size={17}/><span>BUILDING WITH</span><b>Java · React</b>
              </motion.div>
              <div className="art-caption">DESIGN / DEVELOP / DEPLOY</div>
            </motion.div>
          </div>
          <button className="scroll-cue" onClick={() => goTo("about")}><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></button>
        </section>

        <section className="intro-strip">
          <div className="strip-inner"><span>JAVA</span><b>✳</b><span>REACT.JS</span><b>✳</b><span>SPRING BOOT</span><b>✳</b><span>JAVASCRIPT</span><b>✳</b><span>SQL</span></div>
        </section>

        <section className="section-wrap section-pad" id="about">
          <Reveal><div className="section-kicker">01 / ABOUT ME</div></Reveal>
          <div className="about-grid">
            <Reveal className="section-heading"><h2>Curious mind.<br/><span className="muted-heading">Practical builder.</span></h2></Reveal>
            <Reveal delay={.12} className="about-content">
              <p className="large-copy">I’m a Software Engineering graduate and aspiring Full Stack Web Developer who enjoys turning ideas into useful, well-crafted web applications.</p>
              <p>My foundation includes Java, HTML, CSS, JavaScript, React.js, TypeScript, SQL and GitHub. Through hands-on projects and internship experience, I have worked across frontend and backend development and gained exposure to real-world software development practices.</p>
              <div className="about-facts">
                <div><span className="fact-number">8.28</span><span>CGPA</span></div>
                <div><span className="fact-number">2022–26</span><span>Education</span></div>
                <div><span className="fact-number">02</span><span>Featured projects</span></div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-wrap section-pad" id="skills">
          <Reveal><div className="section-kicker">02 / TOOLKIT</div><div className="section-title-row"><h2>Skills that <span className="gradient-text">make it work.</span></h2><p>A growing toolkit for building across the stack.</p></div></Reveal>
          <div className="skills-grid">
            {skills.map((skill, i) => (
              <Reveal key={skill.name} delay={i * .035}>
                <motion.div className="skill-card" whileHover={{ y: -5, borderColor: "rgba(133,120,255,.6)" }}>
                  <span className="skill-index">{String(i + 1).padStart(2, "0")}</span>
                  <div><h3>{skill.name}</h3><span>{skill.group}</span></div>
                  <ArrowUpRight size={16}/>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section-wrap section-pad" id="experience">
          <Reveal><div className="section-kicker">03 / EXPERIENCE</div><h2>Learning by <span className="muted-heading">building.</span></h2></Reveal>
          <div className="timeline">
            <Reveal className="timeline-item">
              <div className="timeline-marker"><BriefcaseBusiness size={17}/></div>
              <div className="timeline-date">AUG 2026 — PRESENT</div>
              <div className="timeline-main">
                <div className="timeline-title"><h3>Full Stack Web Development Intern</h3><span>VDART Academy</span></div>
                <p>Developed a Hall Booking System with user registration, login, hall availability checking, booking management and admin control.</p>
                <p>Built responsive user interfaces using HTML, CSS, JavaScript, React.js and TypeScript.</p>
                <div className="tag-row"><span>React.js</span><span>TypeScript</span><span>JavaScript</span><span>UI Development</span></div>
              </div>
            </Reveal>
            <Reveal className="timeline-item" delay={.1}>
              <div className="timeline-marker"><BriefcaseBusiness size={17}/></div>
              <div className="timeline-date">INTERNSHIP</div>
              <div className="timeline-main">
                <div className="timeline-title"><h3>Full Stack Java Developer Intern</h3><span>Softtwig Technology Solution OPC Pvt. Ltd.</span></div>
                <p>Developed a full-stack E-Commerce web application as an internship project and gained hands-on experience in the real-world software development lifecycle (SDLC).</p>
                <div className="tag-row"><span>Java</span><span>Full Stack</span><span>SDLC</span></div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-wrap section-pad projects-section" id="projects">
          <Reveal><div className="section-kicker">04 / SELECTED WORK</div><div className="section-title-row"><h2>Ideas into <span className="gradient-text">applications.</span></h2><p>Projects developed through hands-on learning and internship experience.</p></div></Reveal>
          <div className="project-list">
            {projects.map((project, i) => (
              <Reveal key={project.number} delay={i * .1}>
                <article className={`project-card ${project.tone}`}>
                  <div className="project-visual">
                    <div className="project-visual-grid"/>
                    <div className="project-monogram">{project.mark}</div>
                    <span className="visual-label">PROJECT / {project.number}</span>
                    <div className="visual-orb"/>
                  </div>
                  <div className="project-info">
                    <div className="project-meta"><span>{project.number} — {project.type}</span><Sparkles size={15}/></div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <ul>{project.details.map(item => <li key={item}><CheckCircle2 size={14}/>{item}</li>)}</ul>
                    <div className="tag-row">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section-wrap section-pad education-section">
          <Reveal><div className="section-kicker">05 / EDUCATION & RECOGNITION</div><h2>Foundations for <span className="muted-heading">what's next.</span></h2></Reveal>
          <div className="education-grid">
            <Reveal className="education-card">
              <GraduationCap size={22}/>
              <span className="small-label">2022 — 2026</span>
              <h3>B.Tech — Information Technology</h3>
              <p>Selvam College of Technology, Namakkal</p>
              <div className="cgpa-pill">CGPA · 8.28</div>
            </Reveal>
            <Reveal className="cert-card" delay={.1}>
              <h3>Certifications & Activities</h3>
              <ul>
                <li>Project Presentation — Technical Symposium, Selvam College of Technology</li>
                <li>Code Debugging Competition — Paavai College</li>
                <li>React JS Workshop Participant — Kongunadu College</li>
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-glow"/>
          <div className="section-wrap contact-inner">
            <Reveal><div className="section-kicker">06 / LET'S CONNECT</div><h2>Have an idea?<br/><span className="gradient-text">Let's build it.</span></h2><p className="contact-copy">I'm looking for an opportunity to contribute, learn and grow as a Full Stack Developer. Let's start a conversation.</p></Reveal>
            <Reveal delay={.12} className="contact-actions">
              <button className="button-primary large-button" onClick={copyEmail}>{copied ? "Email copied!" : "Copy email address"} {copied ? <CheckCircle2 size={18}/> : <Mail size={18}/>}</button>
              <a className="contact-line" href="tel:9047947365"><Phone size={17}/> +91 9047947365 <ArrowUpRight size={15}/></a>
              <a className="contact-line" href="mailto:vishwaveerasamy06@gmail.com"><Mail size={17}/> vishwaveerasamy06@gmail.com <ArrowUpRight size={15}/></a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); goTo("home"); }}><span className="brand-symbol">V<span>.</span></span><span className="brand-name">VISHWA V</span></a>
        <span>Designed & built with curiosity.</span>
        <button onClick={() => goTo("home")}>BACK TO TOP ↑</button>
        <small>© {new Date().getFullYear()} Vishwa V</small>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
