import React, { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Download,
  Menu,
  X,
  Code2,
  Database,
  Braces,
  BrainCircuit,
  Layers3,
  Terminal,
  ExternalLink,
  MapPin,
  CheckCircle2,
  Send,
  Sparkles,
} from "lucide-react";

const profile = {
  name: "Varun Raj",
  role: "Software Engineer",
  location: "Warangal, Telangana, India",
  email: "varuncraj.r@gmail.com", // TODO: replace with your email
  github: "https://github.com/varun8074", // TODO: replace
  linkedin: "https://www.linkedin.com/in/r-varun-raj-36b42a259/", // TODO: replace
};

const projects = [
  {
    number: "01",
    type: "WEB DEVELOPMENT · INSTITUTIONAL WEBSITE",
    title: "Transportation Engineering Program Website",
    description:
      "Contributed to the development and enhancement of the Civil Engineering Transportation Program website at NIT Warangal, helping present program information through a dedicated web platform.",
    details: [
      "Developed and enhanced website pages",
      "Supported content review, code consistency and validation",
      "Coordinated with project researchers and stakeholders",
    ],
    stack: ["Web Development", "HTML", "CSS", "JavaScript"],
    accent: "violet",
    icon: Code2,
    github: "https://github.com/tdhead/NITW-Transportation",
    demo: "https://nitw.ac.in/td/",
  },
  {
    number: "02",
    type: "COMPUTER VISION · MACHINE LEARNING",
    title: "Automated Turning Movement Count",
    description:
      "A computer-vision workflow to identify vehicle movements at road intersections and generate turning-movement counts for traffic analysis.",
    details: [
      "YOLOv8 vehicle detection",
      "Deep SORT object tracking",
      "Dynamic virtual lines and trajectory analysis",
    ],
    stack: ["Python", "OpenCV", "YOLOv8", "Deep SORT"],
    accent: "blue",
    icon: BrainCircuit,
    github: "https://github.com/varun8074/new-vehicle-detection-model", // TODO: add project repository
    demo: "#", // TODO: add demo link if available
  },
  {
    number: "03",
    type: "BACKEND ENGINEERING · API DEVELOPMENT",
    title: "Legacy Application Web Migration",
    description:
      "Backend development for web applications that replace legacy Windows-based workflows with browser-accessible services and APIs.",
    details: [
      "RESTful API development with FastAPI",
      "Unit testing with pytest",
      "API exploration through Swagger UI and code-quality checks",
    ],
    stack: ["Python", "FastAPI", "pytest", "Swagger", "SonarQube"],
    accent: "green",
    icon: Braces,
    github: "https://github.com/varun8074/lexi.sg-rag-backend-test", // TODO: add project repository
    demo: "#",
  },
  {
    number: "04",
    type: "WEB DEVELOPMENT · AUTHENTICATION",
    title: "Graphical Password Authentication",
    description:
      "A colour-based graphical password concept designed to make password entry less predictable to shoulder-surfing observers.",
    details: [
      "Eight-sector colour wheel interface",
      "Circular navigation in clockwise and counter-clockwise directions",
      "User authentication and storage with MySQL",
    ],
    stack: ["Python", "Flask", "MySQL", "HTML", "CSS"],
    accent: "violet",
    icon: Layers3,
    github: "https://github.com/varun8074/Piechart-Patronage", // TODO: add project repository
    demo: "#",
  },
];

const skillGroups = [
  {
    title: "Programming",
    icon: Code2,
    skills: ["Python", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "Backend & APIs",
    icon: Braces,
    skills: ["FastAPI", "Flask", "REST APIs", "Pydantic", "Swagger UI"],
  },
  {
    title: "Data & Storage",
    icon: Database,
    skills: ["MySQL", "AWS exposure", "Data validation"],
  },
  {
    title: "Quality & Tools",
    icon: Terminal,
    skills: ["pytest", "SonarQube", "Git", "Kibana", "Grafana"],
  },
  {
    title: "Machine Learning",
    icon: BrainCircuit,
    skills: ["YOLOv8", "Deep SORT", "OpenCV", "Computer Vision"],
  },
  {
    title: "Ways of Working",
    icon: Layers3,
    skills: ["Agile", "Scrum", "Unit Testing", "Clean Architecture"],
  },
];

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">
            V<span>.</span>
          </span>
          <span>RAYABARAPU VARUN RAJ</span>
        </a>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="pulse-dot"></span> OPEN TO SOFTWARE ENGINEERING
              OPPORTUNITIES
            </div>
            <p className="hero-intro">Hello, I'm</p>
            <h1>
              Varun Raj<span className="accent">.</span>
            </h1>
            <h2>
              Building reliable software
              <br />
              <span className="muted">from APIs to applications.</span>
            </h2>
            <p className="hero-description">
              I'm a Software Engineer focused on backend development, web
              applications and practical machine-learning solutions. I enjoy
              turning complex requirements into clean, maintainable software.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a className="button button-secondary" href="#contact">
                Get in touch <ArrowRight size={17} />
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <MapPin size={15} /> {profile.location}
              </span>
              <span className="meta-divider"></span>
              <span>
                <Sparkles size={15} /> Backend · Web · ML
              </span>
            </div>
          </div>
          <div
            className="hero-visual"
            aria-label="Decorative code illustration"
          >
            <div className="visual-glow"></div>
            <div className="code-window">
              <div className="window-top">
                <div className="window-dots">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
                <span>developer.py</span>
                <span className="window-lock">●</span>
              </div>
              <div className="code-content">
                <div>
                  <span className="line-no">01</span>
                  <span className="code-purple">class</span>{" "}
                  <span className="code-yellow">SoftwareEngineer</span>:
                </div>
                <div>
                  <span className="line-no">02</span>{" "}
                  <span className="code-purple">def</span>{" "}
                  <span className="code-blue">__init__</span>(self):
                </div>
                <div>
                  <span className="line-no">03</span> self.name ={" "}
                  <span className="code-green">"Varun Raj"</span>
                </div>
                <div>
                  <span className="line-no">04</span> self.focus = [
                </div>
                <div>
                  <span className="line-no">05</span>{" "}
                  <span className="code-green">"Backend Development"</span>,
                </div>
                <div>
                  <span className="line-no">06</span>{" "}
                  <span className="code-green">"Web Applications"</span>,
                </div>
                <div>
                  <span className="line-no">07</span>{" "}
                  <span className="code-green">"Machine Learning"</span>
                </div>
                <div>
                  <span className="line-no">08</span> ]
                </div>
                <div>
                  <span className="line-no">09</span> self.build({" "}
                  <span className="code-purple">)</span>
                  <span className="cursor"></span>
                </div>
              </div>
              <div className="code-status">
                <span>
                  <span className="status-dot"></span> Ready to build
                </span>
                <span>Python 3</span>
              </div>
            </div>
            <div className="float-card float-card-top">
              <span className="float-icon">
                <Code2 size={17} />
              </span>
              <span>
                <b>Clean code</b>
                <small>Built to maintain</small>
              </span>
            </div>
            <div className="float-card float-card-bottom">
              <span className="float-icon green-icon">
                <CheckCircle2 size={17} />
              </span>
              <span>
                <b>Problem solver</b>
                <small>Always learning</small>
              </span>
            </div>
            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>
          </div>
          <a className="scroll-cue" href="#about">
            <span></span> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="about-section section-wrap" id="about">
          <SectionHeading
            eyebrow="01 / ABOUT ME"
            title="A little about my journey"
            subtitle="I care about how software works behind the scenes — and how well it works for the people using it."
          />
          <div className="about-grid">
            <div className="about-main panel">
              <span className="panel-kicker">WHO I AM</span>
              <h3>Engineering thoughtful solutions, one problem at a time.</h3>
              <p>
                My experience spans backend and web development, API
                implementation, data handling and machine-learning applications.
                I've contributed to web development work at NIT Warangal and
                gained exposure to engineering practices through FactSet
                learning and project activities.
              </p>
              <p>
                I value readable code, clear API contracts, meaningful tests and
                collaboration. I'm interested in building software that is
                dependable, useful and easy to maintain.
              </p>
              <a className="text-link" href="#experience">
                Explore my experience <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="about-side">
              <div className="mini-stat panel">
                <span className="stat-icon">
                  <Braces size={19} />
                </span>
                <div>
                  <b>Backend-first</b>
                  <small>APIs, services & application logic</small>
                </div>
              </div>
              <div className="mini-stat panel">
                <span className="stat-icon">
                  <BrainCircuit size={19} />
                </span>
                <div>
                  <b>Cross-disciplinary</b>
                  <small>Web development meets applied ML</small>
                </div>
              </div>
              <div className="mini-stat panel">
                <span className="stat-icon">
                  <CheckCircle2 size={19} />
                </span>
                <div>
                  <b>Quality-minded</b>
                  <small>Testing, maintainability & code quality</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section section-wrap" id="skills">
          <SectionHeading
            eyebrow="02 / TOOLKIT"
            title="Technologies I work with"
            subtitle="A practical toolkit for building, testing and improving software."
          />
          <div className="skills-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <article className="skill-card panel" key={group.title}>
                  <div className="skill-title">
                    <span className="skill-icon">
                      <Icon size={19} />
                    </span>
                    <h3>{group.title}</h3>
                  </div>
                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="experience-section section-wrap" id="experience">
          <SectionHeading
            eyebrow="03 / EXPERIENCE"
            title="Where I've contributed"
            subtitle="Development experience, collaborative engineering and continuous learning."
          />
          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-card panel">
                <div className="timeline-top">
                  <div>
                    <span className="timeline-type">
                      WEB DEVELOPMENT · DATA & SOFTWARE
                    </span>
                    <h3>NIT Warangal</h3>
                    <p className="timeline-role">
                      Web Development / Software Project Contribution
                    </p>
                  </div>
                  <span className="timeline-label">
                    Professional experience
                  </span>
                </div>
                <ul>
                  <li>
                    Contributed to the Civil Engineering Transportation Program
                    website, supporting development and enhancement of web pages
                    and development of an ML model to implement Turning movement
                    count.
                  </li>
                  <li>
                    Worked with project data, including consistency checks,
                    review and validation to support data availability and
                    correctness.
                  </li>
                  <li>
                    Collaborated with JRFs and project stakeholders,
                    participated in status discussions and supported
                    coordination of software and testing activities.
                  </li>
                  <li>
                    Gained exposure to AWS-based project data workflows and
                    applied Agile/Scrum practices.
                  </li>
                </ul>
                <div className="experience-tags">
                  <span>Web Development</span>
                  <span>Python</span>
                  <span>Data Management</span>
                  <span>Agile / Scrum</span>
                </div>
              </div>
            </article>
            <article className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-card panel">
                <div className="timeline-top">
                  <div>
                    <span className="timeline-type">
                      ENGINEERING EXPOSURE · TRAINING & PROJECT ACTIVITIES
                    </span>
                    <h3>FactSet</h3>
                    <p className="timeline-role">
                      internship (backend development)
                    </p>
                  </div>
                  <span className="timeline-label">internship experience</span>
                </div>
                <ul>
                  <li>
                    Participated in technical learning, coding challenges and
                    sessions with FactSet engineers and other externs.
                  </li>
                  <li>
                    Gained exposure to FactSet products, clients and engineering
                    teams, along with professional development workshops.
                  </li>
                  <li>
                    Worked on backend-oriented application migration concepts
                    using Python, FastAPI and pytest in project activities.
                  </li>
                  <li>
                    Practised API development, unit testing, Swagger
                    documentation and code-quality workflows.
                  </li>
                </ul>
                <div className="experience-tags">
                  <span>Python</span>
                  <span>FastAPI</span>
                  <span>pytest</span>
                  <span>Swagger UI</span>
                  <span>SonarQube</span>
                </div>
              </div>
            </article>
          </div>
          <p className="small-note">
            Experience descriptions are drafted from the information provided.
            Add exact job titles, employment types and dates before publishing.
          </p>
        </section>

        <section className="projects-section section-wrap" id="projects">
          <SectionHeading
            eyebrow="04 / SELECTED WORK"
            title="Projects that bring ideas to life"
            subtitle="A selection of work across computer vision, backend engineering and web application development."
          />
          <div className="projects-grid">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <article
                  className={`project-card panel ${project.accent}`}
                  key={project.number}
                >
                  <div className="project-top">
                    <span className="project-number">
                      {project.number} / PROJECT
                    </span>
                    <span className="project-icon">
                      <Icon size={23} />
                    </span>
                  </div>
                  <span className="project-type">{project.type}</span>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <ul className="project-details">
                    {project.details.map((detail) => (
                      <li key={detail}>
                        <span className="detail-bullet"></span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <div className="project-stack">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a
                      href={project.github}
                      onClick={(e) =>
                        project.github === "#" && e.preventDefault()
                      }
                      aria-label={`GitHub for ${project.title}`}
                    >
                      GitHub <Github size={15} />
                    </a>
                    <a
                      href={project.demo}
                      onClick={(e) =>
                        project.demo === "#" && e.preventDefault()
                      }
                      aria-label={`Demo for ${project.title}`}
                    >
                      Live demo <ExternalLink size={15} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="small-note">
            Project repository and live-demo links are placeholders until you
            add your actual URLs.
          </p>
        </section>

        <section className="approach-section section-wrap">
          <div className="approach-panel panel">
            <div>
              <span className="eyebrow">HOW I WORK</span>
              <h2>Good software is more than code.</h2>
              <p>
                I aim to understand the problem, design a clear solution, test
                the important paths and keep the result maintainable.
              </p>
            </div>
            <div className="approach-steps">
              {[
                "Understand the requirement",
                "Design simple, clear APIs",
                "Build and test iteratively",
                "Review, improve and document",
              ].map((step, i) => (
                <div className="approach-step" key={step}>
                  <span>0{i + 1}</span>
                  {step}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <SectionHeading
            eyebrow="05 / CONTACT"
            title="Have a role or project in mind?"
            subtitle="I'm interested in connecting with teams building useful products and solving meaningful engineering problems."
          />
          <div className="contact-panel panel">
            <div>
              <span className="contact-overline">LET'S CONNECT</span>
              <h3>
                Let's build something
                <br />
                <span className="accent">meaningful.</span>
              </h3>
              <p>
                For software engineering opportunities, collaborations or a
                conversation about technology, feel free to reach out.
              </p>
            </div>
            <div className="contact-actions">
              <a
                className="button button-primary"
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
              >
                <Mail size={17} /> Email me <ArrowUpRight size={16} />
              </a>
              <a
                className="social-link"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={18} /> GitHub <ArrowUpRight size={14} />
              </a>
              <a
                className="social-link"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} />
              </a>
              <span className="contact-location">
                <MapPin size={15} /> {profile.location}
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">
            V<span>.</span>
          </span>
          <span>RAYABARAPU VARUN RAJ</span>
        </a>
        <span>Designed & built with care.</span>
        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>
      </footer>
    </>
  );
}

export default App;
