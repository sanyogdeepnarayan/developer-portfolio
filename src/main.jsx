import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, Code2, Database, Layers3, Terminal, ExternalLink } from 'lucide-react';
import './style.css';

const skills = [
  { title: 'Frontend', icon: Layers3, items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap', 'Responsive Design'] },
  { title: 'Backend', icon: Code2, items: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Security', 'Node.js', 'Express.js', 'REST APIs'] },
  { title: 'Database', icon: Database, items: ['MySQL', 'MongoDB', 'Mongoose', 'JPA / Hibernate'] },
  { title: 'Tools', icon: Terminal, items: ['Git', 'GitHub', 'Postman', 'Maven', 'VS Code', 'Eclipse'] },
];

const projects = [
  { number: '01', name: 'DevHub', type: 'MERN · Developer Community', description: 'A developer community platform where users can create profiles, share posts and connect around their work. Built with authentication and a MongoDB-backed API.', stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'], color: 'violet' },
  { number: '02', name: 'YelpCamp', type: 'Full Stack · Campground Discovery', description: 'A campground discovery and review application. Users can explore campgrounds, create listings and share reviews through a server-rendered web experience.', stack: ['Node.js', 'Express', 'MongoDB', 'EJS'], color: 'orange' },
  { number: '03', name: 'TaskFlow', type: 'MERN · Task Management', description: 'A task management application with a React frontend and an Express API, using MongoDB for persistent data and JWT-based authentication.', stack: ['React', 'Express', 'MongoDB', 'JWT'], color: 'blue' },
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <>
    <header className="nav-wrap">
      <nav className="nav container">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">S.</span><span>PORTFOLIO<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}><Menu size={21}/></button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {['About', 'Skills', 'Projects', 'Contact'].map(x => <a key={x} href={`#${x.toLowerCase()}`} onClick={closeMenu}>{x}</a>)}
          <a className="nav-cta" href="mailto:sanyogdeepnarayan@gmail.com">Let's talk <ArrowUpRight size={15}/></a>
        </div>
      </nav>
    </header>

    <main>
      <section className="hero container" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> OPEN TO OPPORTUNITIES <span className="eyebrow-line"/></div>
          <p className="intro">Hello, I'm Sanyog D.</p>
          <h1>I build things<br/>for the <span className="accent-text">web<span className="period">.</span></span></h1>
          <p className="hero-desc">I am a Full Stack Developer interested in building scalable web applications. I enjoy creating responsive user experiences and reliable backend systems, and I am looking for an opportunity to contribute, learn and grow with a development team.</p>
          <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button secondary" href="mailto:sanyogdeepnarayan@gmail.com">Get in touch <Mail size={16}/></a></div>
          <div className="hero-social"><a href="https://github.com/sanyogdeepnarayan" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><span className="social-sep">/</span><a href="https://www.linkedin.com/in/samd780" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><span className="social-sep">/</span><a href="mailto:sanyogdeepnarayan@gmail.com"><Mail size={17}/> Email</a></div>
        </div>
        <div className="hero-art" aria-label="Decorative code illustration">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="code-window"><div className="window-top"><div className="window-dots"><i/><i/><i/></div><span>developer.js</span><span className="window-lock">●</span></div>
            <div className="code-lines"><div><span className="ln">01</span><span className="pink">const</span> <span className="cyan">developer</span> = {'{'}</div><div><span className="ln">02</span>&nbsp;&nbsp;name: <span className="green">'Sanyog'</span>,</div><div><span className="ln">03</span>&nbsp;&nbsp;role: <span className="green">'Full Stack Dev'</span>,</div><div><span className="ln">04</span>&nbsp;&nbsp;build: [</div><div><span className="ln">05</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="yellow">'Web apps'</span>,</div><div><span className="ln">06</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="yellow">'APIs'</span>,</div><div><span className="ln">07</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="yellow">'Ideas'</span></div><div><span className="ln">08</span>&nbsp;&nbsp;]</div><div><span className="ln">09</span>{'}'};</div><div className="code-cursor"><span className="ln">10</span><span className="pink">let</span> <span className="cyan">nextProject</span> = <span className="green">'loading...'</span><b>_</b></div></div>
          </div>
          <div className="float-tag tag-top"><span className="tag-icon">✳</span> Clean code</div><div className="float-tag tag-bottom"><span className="tag-icon">⌘</span> Always learning</div>
          <div className="art-cross cross-a">+</div><div className="art-cross cross-b">+</div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={16}/></a>
      </section>

      <section className="section about-section" id="about"><div className="container section-grid"><div><p className="section-kicker">01 / ABOUT ME</p><h2>Curious mind.<br/><span className="muted-heading">Practical builder.</span></h2></div><div className="about-text"><p className="lead">I’m a developer who likes understanding how things work — from the interface a user interacts with to the systems running behind it.</p><p>My work spans frontend development with React and backend development with Java, Spring Boot and the MERN stack. I value readable code, thoughtful problem-solving and continuous improvement.</p><p>I hold a Bachelor of Engineering in Electronics and am focused on growing as a software developer through hands-on projects and consistent learning.</p><div className="about-facts"><div><strong>Full Stack</strong><span>Development focus</span></div><div><strong>React + Java</strong><span>Core technologies</span></div><div><strong>Always learning</strong><span>Growth mindset</span></div></div></div></div></section>

      <section className="section skills-section" id="skills"><div className="container"><div className="section-heading"><div><p className="section-kicker">02 / TOOLKIT</p><h2>Tools of the trade<span className="period">.</span></h2></div><p className="heading-note">Technologies I use to bring ideas<br/>from concept to working product.</p></div><div className="skill-grid">{skills.map((s, i) => <article className="skill-card" key={s.title}><div className="skill-card-top"><span className="skill-icon"><s.icon size={20}/></span><span className="skill-index">0{i+1}</span></div><h3>{s.title}</h3><div className="skill-tags">{s.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div></div></section>

      <section className="section projects-section" id="projects"><div className="container"><div className="section-heading"><div><p className="section-kicker">03 / SELECTED WORK</p><h2>Things I've built<span className="period">.</span></h2></div><p className="heading-note">A selection of projects where<br/>I put ideas into practice.</p></div><div className="project-list">{projects.map(p => <article className={`project-card ${p.color}`} key={p.number}><div className="project-number">/{p.number}</div><div className="project-main"><p className="project-type">{p.type}</p><h3>{p.name}</h3><p className="project-desc">{p.description}</p><div className="project-stack">{p.stack.map(t => <span key={t}>{t}</span>)}</div></div><a className="project-link" href="https://github.com/sanyogdeepnarayan" target="_blank" rel="noreferrer" aria-label={`Browse GitHub profile for ${p.name}`}><ArrowUpRight size={22}/></a></article>)}</div><p className="projects-footnote">Want to see more? <a href="https://github.com/sanyogdeepnarayan" target="_blank" rel="noreferrer">Explore my GitHub profile <ExternalLink size={13}/></a></p></div></section>

      <section className="contact-section" id="contact"><div className="container contact-inner"><p className="section-kicker">04 / WHAT'S NEXT?</p><h2>Have a project<br/>in <span className="accent-text">mind?</span></h2><p className="contact-desc">I'm open to opportunities, collaborations and conversations about building great products.</p><a className="contact-email" href="mailto:sanyogdeepnarayan@gmail.com">Let's make it happen <ArrowUpRight size={22}/></a><div className="contact-bottom"><span>Based in Maharashtra, India</span><a href="mailto:sanyogdeepnarayan@gmail.com">sanyogdeepnarayan@gmail.com</a></div></div></section>
    </main>
    <footer className="footer"><div className="container footer-inner"><a className="brand" href="#home"><span className="brand-mark">S.</span><span>PORTFOLIO<span className="brand-dot">.</span></span></a><span>Designed & built with care.</span><div className="footer-social"><a href="https://github.com/sanyogdeepnarayan" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href="https://www.linkedin.com/in/samd780" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="mailto:sanyogdeepnarayan@gmail.com" aria-label="Email"><Mail size={17}/></a></div><span>© {new Date().getFullYear()} Sanyog Deepnarayan</span></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
